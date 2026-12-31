#!/usr/bin/env node
// Static link and asset checker for the Aurelia site. No dependencies.
// Verifies: every internal href points at a real file, every #fragment exists on its target page,
// and every img/script/stylesheet src exists on disk. Exits 1 when anything is broken.

import { readdir, readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const htmlFiles = (await readdir(ROOT)).filter((f) => f.endsWith('.html')).sort();
const pages = new Map();

for (const file of htmlFiles) {
  const html = await readFile(join(ROOT, file), 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  pages.set(file, { html, ids });
}

const problems = [];
let checked = 0;

const isExternal = (url) => /^(https?:|mailto:|tel:|data:|javascript:)/i.test(url);

for (const [file, { html }] of pages) {
  // Anchors and links
  for (const m of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    const href = m[1];
    checked++;
    if (isExternal(href)) continue;
    const [pathPart, hash] = href.split('#');
    const target = pathPart === '' ? file : pathPart.split('?')[0];
    const abs = join(ROOT, target);
    if (!existsSync(abs) || (await stat(abs)).isDirectory()) {
      problems.push(`${file}: broken link "${href}" (no file ${target})`);
      continue;
    }
    if (hash) {
      const dest = pages.get(target);
      if (!dest) continue; // not an html page, so no ids to check
      if (!dest.ids.has(hash)) problems.push(`${file}: link "${href}" points to missing #${hash} on ${target}`);
    }
  }

  // Assets: img src, script src, link href stylesheet
  for (const m of html.matchAll(/<(img|script|link)\s[^>]*?(src|href)="([^"]+)"/g)) {
    const url = m[3];
    if (isExternal(url)) continue;
    checked++;
    const clean = url.split('?')[0];
    if (!existsSync(join(ROOT, clean))) problems.push(`${file}: missing asset "${url}"`);
  }

  // srcset entries
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(',')) {
      const url = part.trim().split(/\s+/)[0];
      if (!url || isExternal(url)) continue;
      checked++;
      if (!existsSync(join(ROOT, url))) problems.push(`${file}: missing srcset asset "${url}"`);
    }
  }

  // Every page must have one h1 and a title
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) problems.push(`${file}: expected 1 <h1>, found ${h1s}`);
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${file}: missing <title>`);
}

// Image alt text on every img
for (const [file, { html }] of pages) {
  for (const m of html.matchAll(/<img\s[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) problems.push(`${file}: <img> without alt: ${m[0].slice(0, 80)}`);
  }
}

if (problems.length) {
  console.error(`Found ${problems.length} problem(s):`);
  for (const p of problems) console.error('  - ' + p);
  process.exit(1);
}
console.log(`OK: ${htmlFiles.length} pages, ${checked} links and assets checked, nothing broken.`);
