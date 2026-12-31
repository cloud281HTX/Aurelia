# Aurelia site

Static marketing site for Aurelia, an AI product photography and Rest Motion studio. Nine plain HTML pages, one stylesheet and one script. No build step and no framework, so it runs on any static host.

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Home: hero with a live photo-editor preview, solutions, before/after comparison, Rest Motions, pipeline teaser, closing call to action |
| `gallery.html` | Filterable grid of demo plates with a full-size lightbox |
| `process.html` | The five-step pipeline, what the client does, and the checks run before delivery |
| `pricing.html` | Three tiers, a comparison table and FAQ. Each tier button opens the contact form with that package selected |
| `contact.html` | Booking and quote form with validation, a honeypot field, and a mail or endpoint hand-off |
| `thanks.html` | Confirmation page after a successful request |
| `terms.html`, `privacy.html` | Legal pages (drafts, see below) |
| `404.html` | Not-found page (GitHub Pages serves it automatically) |

## Run it locally

```bash
npm run serve          # http://localhost:8080
```

## Check it

```bash
npm run check          # every internal link, #anchor and image path; alt text; one h1 per page
npm install            # once, for the browser test
npx playwright install chromium
npm test               # opens every page in a headless browser and walks the main journeys
```

CI runs `npm run check` on every push (`.github/workflows/ci.yml`).

## Before launch: things to replace

1. **Contact email.** `shumit@a5talent.com` appears in `assets/js/site.js` (`CONFIG.contactEmail`), `contact.html`, `terms.html` and `privacy.html`. Replace all four.
2. **Form delivery.** The form currently opens the visitor's mail app with the request filled in. For a proper inbox, set `CONFIG.formEndpoint` in `assets/js/site.js` to a form service that accepts a JSON POST (Formspree, Netlify Forms, or your own API). Do not put secrets in this file.
3. **Demo photos.** The six images in `assets/img/` are stock photos from Unsplash, used as demo plates. Several show third-party brands. Replace them with your own product shots before you sell to clients, and update the captions and `alt` text.
4. **Figures.** The stats (48–72h turnaround, −75% cost, 4:5 and 9:16 formats) and the tier prices come from the original page. Confirm them before launch.
5. **Legal pages.** `terms.html` and `privacy.html` are plain drafts. Have a lawyer review them for your jurisdiction.
6. **Business name.** "AURELIA" and "Aurelia Studio" are used throughout.

## Editing

- Styles live in `assets/css/site.css`. Colours are CSS variables at the top.
- Behaviour lives in `assets/js/site.js`: photo-editor sliders, Rest Motion preview, before/after comparison, gallery filters and lightbox, and form validation.
- Each page has the same header and footer. When you change navigation, update every page and run `npm run check`.

## Deploying

Any static host works. For GitHub Pages: Settings → Pages → deploy from the `main` branch, root folder. The `.nojekyll` file is already in place.
