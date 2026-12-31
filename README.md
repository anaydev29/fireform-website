# FireForm Website

[![Digital Public Good](https://img.shields.io/badge/Digital_Public_Good-recognized-blue.svg)](https://thefireform.org/dpg)

The public website for **FireForm**, a recognized Digital Public Good and 1st place winner of the Reboot the Earth hackathon, hosted by the United Nations and UC Santa Cruz. Salesforce provided project mentorship.

This repository contains the website built with **Vite + React + TypeScript** (all 22 routes migrated from static HTML). For the app, see the [backend](https://github.com/fireform-core/fireform-backend) and [desktop app](https://github.com/fireform-core/fireform-frontend) repositories.

---

## Tech Stack

- **Vite** (`base: '/'` for custom domain `thefireform.org`)
- **React 19** + **TypeScript**
- **React Router** (`BrowserRouter` with all 22 routes)
- **i18next / react-i18next** (`src/i18n/`, `en` default & `fallbackLng: 'en'`, with `es` and `ca` translations)
- **Vitest + React Testing Library**
- Post-build prerender script (`scripts/prerender.mjs`) emitting `dist/<route>/index.html` with route-specific SEO tags and `dist/404.html`

---

## Project Structure

| Path | Description |
|---|---|
| `index.html` | Vite HTML entry with replaceable SEO marker block |
| `public/` | Unchanged static assets (`assets/`, `CNAME`, `robots.txt`, `sitemap.xml`, `site.webmanifest`) and `.html` redirect files (`download.html`, `dpg.html`, `privacy.html`, `terms.html`) |
| `src/styles.css` | Shared stylesheet preserved from the static site |
| `src/data/route-meta.json` | Source-of-truth SEO metadata (`title`, meta, canonical, Open Graph, Twitter, JSON-LD) for all 22 routes |
| `src/data/routes.ts` | Route list and metadata helpers |
| `src/i18n/` | `i18next` configuration and `locales/{en,es,ca}/*.json` namespaces |
| `src/components/` | `Layout`, `Navbar`, `Footer`, `SeoHead`, `HeroDemo`, `StudioWalkthrough`, `ContactSection`, `Icons` |
| `src/pages/` | Page components for all 22 routes (`HomePage`, `DownloadPage`, `DpgPage`, `PrivacyPage`, `TermsPage`, `About*`, `products/*`) plus `NotFoundPage` |
| `scripts/prerender.mjs` | Emits `dist/<route>/index.html` for all 22 routes and copies `dist/index.html` to `dist/404.html` |
| `.github/workflows/deploy.yml` | GitHub Pages workflow (runs only on push to `main`) |

---

## Setup & Commands

Requires **Node.js 22+** (or any modern LTS compatible with Vite 6) and **npm**.

```bash
# Clone the repository
git clone https://github.com/fireform-core/fireform-website.git
cd fireform-website

# Install dependencies
npm install

# Start local dev server
npm run dev

# Run TypeScript type check
npm run typecheck

# Run Vitest + React Testing Library tests
npm test

# Watch mode for tests
npm run test:watch

# Build production bundle, emit per-route index.html files, and copy 404.html
npm run build

# Preview production build locally
npm run preview
```

---

## Translations (i18n)

The site supports English (`en`, default and fallback), Spanish (`es`), and Catalan (`ca`). Translations live under `src/i18n/locales/<lang>/<namespace>.json` with 8 namespaces: `translation`, `download`, `dpg`, `privacy`, `terms`, `about`, `products`, and `seo`.

### Updating existing copy

1. Edit the corresponding JSON file(s) in `src/i18n/locales/en/` first when changing English source text, then update `es` and `ca` to match.
2. Preserve all key names, array lengths, `{{placeholder}}` interpolation tokens, and inline tags (e.g. `<0>...</0>`).
3. Keep contact form `<option value>` identifiers and `mailto:` subject/body in English; only the visible labels are translated.
4. Run `npm test` — `src/i18n.test.tsx` verifies key, array length, placeholder, and tag parity across `en`, `es`, and `ca`.

### Adding a new language

1. Copy `src/i18n/locales/en/` to `src/i18n/locales/<code>/` and translate each namespace JSON file.
2. Import and register the new namespace bundles in `src/i18n/index.ts`, and add `<code>` to `SUPPORTED_LANGUAGES`.
3. Add the language option (native name and compact `<code>` label for narrower desktop widths) in `src/components/LanguageSwitcher.tsx`.
4. Extend the parity loop in `src/i18n.test.tsx` to include `<code>` and run `npm test && npm run build`.

### How the `en` fallback works

- `fallbackLng` is set to `'en'` in `src/i18n/index.ts`. If any key is missing in `es` or `ca`, `i18next` automatically renders the English value for that key.
- The selected language is persisted in `localStorage` under `fireform-lang` and synced to `<html lang>`. Missing, unreadable, or unsupported stored values fall back to `'en'`.
- Prerendered static HTML files in `dist/` remain in English for crawlers; after hydration, `SeoHead` applies localized `<title>`, `<meta>`, Open Graph, and Twitter tags from the `seo` namespace while leaving `canonical` and `og:url` unchanged.

---

## Deployment

Deployment is configured via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) for **GitHub Pages**, running **only on push to `main`**.

> **Note:** Before merging and deploying to `main`, switch GitHub repository **Settings → Pages → Build and deployment → Source** from *Deploy from a branch (`main`)* to ***GitHub Actions***.

The build outputs:
- `dist/index.html` (Home)
- `dist/<route>/index.html` for all 22 routes with route-specific `<title>`, `<meta>`, `<link rel="canonical">`, Open Graph, Twitter, and JSON-LD tags
- `dist/404.html` (copy of `dist/index.html`)
- `dist/download.html`, `dist/dpg.html`, `dist/privacy.html`, `dist/terms.html` (static redirects preserving query strings and hashes)
- `dist/CNAME`, `dist/robots.txt`, `dist/sitemap.xml`, `dist/site.webmanifest`, and `dist/assets/`

---

## Contributing

Contributions to the website (copy improvements, accessibility fixes, new pages, translations) are welcome. Please read the [Contributing Guide](https://github.com/fireform-core/fireform-backend/blob/development/CONTRIBUTING.md) and [Code of Conduct](https://github.com/fireform-core/fireform-backend/blob/development/CODE_OF_CONDUCT.md) in the main repository before submitting a pull request.

---

## License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for details.

Inter is hosted locally under the [SIL Open Font License](public/assets/fonts/inter-license.txt). Interface icons are from [Lucide](public/assets/lucide-license.txt). Platform marks are from [Simple Icons](https://simpleicons.org/). Organization and product marks belong to their respective owners.
