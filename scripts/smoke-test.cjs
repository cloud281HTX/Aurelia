#!/usr/bin/env node
// Browser smoke test for the Aurelia site. Needs Playwright (npm i -D playwright) and a browser.
// Usage: node scripts/smoke-test.cjs [baseUrl]   (default http://127.0.0.1:8080)
// Serve the folder first, e.g. `npm start` (python3 -m http.server 8080).

const { chromium } = require('playwright');

const BASE = process.argv[2] || process.env.BASE_URL || 'http://127.0.0.1:8080';
const PAGES = ['index.html', 'gallery.html', 'pricing.html', 'process.html', 'contact.html', 'thanks.html', 'terms.html', 'privacy.html', '404.html'];
const failures = [];
const pass = [];

const check = (cond, label) => (cond ? pass.push(label) : failures.push(label));
const ignorable = (url) => /fonts\.(googleapis|gstatic)\.com/.test(url);

(async () => {
  const launchOpts = { headless: true };
  if (process.env.CHROME_PATH) launchOpts.executablePath = process.env.CHROME_PATH;
  const browser = await chromium.launch(launchOpts);
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();

  const consoleErrors = [];
  const badResponses = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(String(e)));
  page.on('response', (r) => { if (r.status() >= 400 && !ignorable(r.url())) badResponses.push(`${r.status()} ${r.url()}`); });

  // 1. Every page opens and has one h1
  for (const p of PAGES) {
    const res = await page.goto(`${BASE}/${p}`, { waitUntil: 'load' });
    const h1 = await page.locator('h1').count();
    check(res && res.status() < 400 || p === '404.html', `${p} opens`);
    check(h1 === 1, `${p} has one h1`);
  }

  // 2. Home: nav and CTA wiring
  await page.goto(`${BASE}/index.html`, { waitUntil: 'load' });
  await page.locator('.nav-links a', { hasText: 'Gallery' }).click();
  await page.waitForURL(/gallery\.html$/);
  check(page.url().endsWith('gallery.html'), 'nav Gallery link navigates');

  await page.goto(`${BASE}/index.html`, { waitUntil: 'load' });
  await page.locator('.nav-cta a.btn').click();
  await page.waitForURL(/contact\.html\?plan=sample/);
  const sampleSelected = await page.locator('#plan').inputValue();
  check(sampleSelected.startsWith('Free Sample Batch'), 'free sample CTA preselects the sample package');

  // 3. Photo editor sliders and play button
  await page.goto(`${BASE}/index.html`, { waitUntil: 'load' });
  await page.locator('#ctl-exp').evaluate((el) => { el.value = '115'; el.dispatchEvent(new Event('input')); });
  const expVar = await page.locator('[data-studio-stage]').evaluate((el) => el.style.getPropertyValue('--exp'));
  check(expVar === '1.150', `exposure slider updates CSS var (got "${expVar}")`);
  const expOut = await page.locator('output[data-for="ctl-exp"]').textContent();
  check(expOut === '115%', 'exposure readout updates');
  const movingBefore = await page.locator('[data-studio-stage]').evaluate((el) => el.classList.contains('is-moving'));
  await page.locator('[data-play]').click();
  const movingAfter = await page.locator('[data-studio-stage]').evaluate((el) => el.classList.contains('is-moving'));
  check(movingBefore !== movingAfter, 'play button toggles Rest Motion preview');

  // 4. Before / after comparison: slider, motion mode, looks
  await page.locator('[data-compare-range]').first().evaluate((el) => { el.value = '20'; el.dispatchEvent(new Event('input')); });
  const split = await page.locator('[data-compare]').first().evaluate((el) => el.style.getPropertyValue('--split'));
  check(split === '20%', `comparison slider sets split (got "${split}")`);
  await page.locator('[data-mode="motion"]').first().click();
  const motionOn = await page.locator('[data-compare]').first().evaluate((el) => el.classList.contains('is-moving'));
  check(motionOn, 'Rest Motion loop mode starts motion');
  await page.locator('[data-mode="slider"]').first().click();
  await page.locator('[data-look]').nth(1).click();
  const rawSrc = await page.locator('#cmp-raw').getAttribute('src');
  check(rawSrc === 'assets/img/look-03.jpg', 'choosing a plate swaps the comparison image');
  const title = await page.locator('[data-look-title]').textContent();
  check(title === 'Pale blue studio', 'choosing a plate updates its title');

  // 5. Gallery filters and lightbox
  await page.goto(`${BASE}/gallery.html`, { waitUntil: 'load' });
  await page.locator('[data-filter="motion"]').click();
  const visible = await page.locator('.tile:not([hidden])').count();
  check(visible === 3, `Motion filter shows 3 tiles (got ${visible})`);
  await page.locator('[data-filter="all"]').click();
  check((await page.locator('.tile:not([hidden])').count()) === 6, 'All filter shows 6 tiles');
  const tileHref = await page.locator('.tile').first().getAttribute('href');
  await page.locator('.tile').first().click();
  check(page.url().endsWith('gallery.html'), 'tile click opens lightbox instead of navigating');
  check(await page.locator('#lightbox').evaluate((d) => d.open), 'lightbox opens');
  await page.locator('[data-lightbox-close]').click();
  check(!(await page.locator('#lightbox').evaluate((d) => d.open)), 'lightbox closes');
  check(tileHref === 'assets/img/look-01.jpg', 'tiles link to full-size image for no-JS users');

  // 6. Pricing buttons carry the chosen package into the form
  await page.goto(`${BASE}/pricing.html`, { waitUntil: 'load' });
  await page.locator('a.btn', { hasText: 'Select Brand Catalog Pro' }).click();
  await page.waitForURL(/contact\.html\?plan=pro/);
  check((await page.locator('#plan').inputValue()).startsWith('Brand Catalog Pro'), 'pricing button preselects Brand Catalog Pro');

  // 7. Contact form: validation, honeypot, submit (mailto fallback)
  await page.goto(`${BASE}/contact.html`, { waitUntil: 'load' });
  await page.locator('form[data-inquiry] button[type="submit"]').click();
  const noticeErr = await page.locator('[data-form-notice]').isVisible();
  check(noticeErr, 'empty submit shows an error notice');
  check((await page.locator('[data-error-for="name"]').textContent()).length > 0, 'name error message shows');
  check((await page.locator('#email').getAttribute('aria-invalid')) === 'true', 'email field marked invalid');

  await page.locator('#name').fill('Camille Laurent');
  await page.locator('#email').fill('camille@example.com');
  await page.locator('#notes').fill('60 fragrance and ceramic SKUs, phone photos on a white box.');
  await page.locator('#consent').check();
  await page.route('mailto:*', (route) => route.abort());
  await page.locator('form[data-inquiry] button[type="submit"]').click();
  await page.waitForTimeout(300);
  const okNotice = await page.locator('[data-form-notice]').evaluate((el) => !el.hidden && el.classList.contains('notice--ok'));
  check(okNotice, 'valid submit shows the success notice (mailto fallback)');

  await page.goto(`${BASE}/contact.html`, { waitUntil: 'load' });
  await page.locator('input[name="website"]').evaluate((el) => { el.value = 'spam'; });
  await page.locator('#name').fill('Bot');
  await page.locator('#email').fill('bot@example.com');
  await page.locator('#notes').fill('Buy cheap links here please now.');
  await page.locator('#consent').check();
  await page.locator('form[data-inquiry] button[type="submit"]').click();
  check(!(await page.locator('[data-form-notice]').isVisible()), 'honeypot filled: submission silently dropped');

  // 8. Footer and legal links open
  await page.goto(`${BASE}/index.html`, { waitUntil: 'load' });
  await page.locator('footer a', { hasText: 'Terms' }).click();
  await page.waitForURL(/terms\.html$/);
  check(page.url().endsWith('terms.html'), 'footer Terms link opens');
  await page.locator('footer a', { hasText: 'Privacy' }).click();
  await page.waitForURL(/privacy\.html$/);
  check(page.url().endsWith('privacy.html'), 'footer Privacy link opens');

  // 9. Mobile menu
  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const mp = await mobile.newPage();
  await mp.goto(`${BASE}/index.html`, { waitUntil: 'load' });
  await mp.locator('[data-menu-toggle]').click();
  check(await mp.locator('[data-mobile-menu]').isVisible(), 'mobile menu opens');
  await mp.locator('[data-mobile-menu] a', { hasText: 'Pricing' }).click();
  await mp.waitForURL(/pricing\.html$/);
  check(mp.url().endsWith('pricing.html'), 'mobile menu link navigates');
  await mobile.close();

  // 10. No JS errors or broken assets during the session
  const realErrors = consoleErrors.filter((e) => !/Failed to load resource/.test(e));
  check(realErrors.length === 0, `no console or page errors${realErrors.length ? ': ' + realErrors.join(' | ') : ''}`);
  check(badResponses.length === 0, `no 4xx/5xx responses${badResponses.length ? ': ' + badResponses.join(' | ') : ''}`);

  await browser.close();

  console.log(`${pass.length} checks passed`);
  if (failures.length) {
    console.error(`${failures.length} FAILED:`);
    for (const f of failures) console.error('  - ' + f);
    process.exit(1);
  }
})().catch((err) => {
  console.error('Smoke test crashed:', err);
  process.exit(1);
});
