# FireForm Website

[![Digital Public Good](https://img.shields.io/badge/Digital_Public_Good-recognized-blue.svg)](https://thefireform.org/dpg)

The public website for **FireForm**, a recognized Digital Public Good and 1st place winner of the Reboot the Earth hackathon, hosted by the United Nations and UC Santa Cruz. Salesforce provided project mentorship.

This repository contains the website built with **Vite + React + TypeScript** (all 22 routes migrated from static HTML). For the app, see the [backend](https://github.com/fireform-core/fireform-backend) and [desktop app](https://github.com/fireform-core/fireform-frontend) repositories.

---

## Tech Stack

- **Vite** (`base: '/'` for custom domain `thefireform.org`)
- **React 19** + **TypeScript**
- **React Router** (`BrowserRouter` with all 22 routes)
- **i18next / react-i18next** (`src/i18n/`, `en` bundled eagerly as default & `fallbackLng: 'en'`, with lazy-loaded `es`, `ca`, `zh`, `pt`, `hi`, and `fr` translations)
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
| `src/i18n/` | `i18next` configuration, lazy locale loader, and `locales/{en,es,ca,zh,pt,hi,fr}/*.json` namespaces |
| `src/components/` | `Layout`, `Navbar`, `Footer`, `SeoHead`, `HeroDemo`, `StudioWalkthrough`, `ContactSection`, `Icons` |
| `src/pages/` | Page components for all 22 routes (`HomePage`, `DownloadPage`, `DpgPage`, `PrivacyPage`, `TermsPage`, `About*`, `products/*`) plus `NotFoundPage` |
| `scripts/prerender.mjs` | Emits `dist/<route>/index.html` for all 22 routes and copies `dist/index.html` to `dist/404.html` |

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

The site supports 7 languages:
- `en` — English (default, fallback, bundled eagerly)
- `es` — Español
- `ca` — Català
- `zh` — 简体中文 (Simplified Chinese)
- `pt` — Português (Brazilian Portuguese)
- `hi` — हिन्दी (Hindi)
- `fr` — Français (French)

Translations live under `src/i18n/locales/<lang>/<namespace>.json` with 8 namespaces: `translation`, `download`, `dpg`, `privacy`, `terms`, `about`, `products`, and `seo`.

> **Note:** The `es`, `ca`, `zh`, `pt`, `hi`, and `fr` translations should be reviewed by fluent speakers before or after merge.

### Updating existing copy

1. Edit the corresponding JSON file(s) in `src/i18n/locales/en/` first when changing English source text, then update the other locale directories to match.
2. Preserve all key names, array lengths, `{{placeholder}}` interpolation tokens, and inline tags (e.g. `<0>...</0>`).
3. Keep URLs, technical/product names, contact form `<option value>` identifiers, and `mailto:` subject/body in English; only the visible labels are translated.
4. Run `npm test` — `src/i18n.test.tsx` verifies key, array length, placeholder, and tag parity across all 7 languages.

### Adding a new language

1. Copy `src/i18n/locales/en/` to `src/i18n/locales/<code>/` and translate each namespace JSON file.
2. Add `<code>` to `SUPPORTED_LANGUAGES`, add its lazy dynamic-import loader to `DEFAULT_LOCALE_LOADERS` in `src/i18n/index.ts`, and include `<code>` in the `manualChunks` locale regex in `vite.config.ts`.
3. Add the `lang.<code>` native endonym key to every locale's `translation.json`, and add the compact desktop code (`<=1120px`) to `COMPACT_LABELS` in `src/components/LanguageSwitcher.tsx`.
4. Add `<code>` to the switching/persistence checks in `src/i18n.test.tsx` and run `npm test && npm run build`.

### Lazy loading, fallback, and fonts

- **Lazy loading:** Only `en` is bundled in the main chunk. Non-English locales are grouped into one Vite chunk per language (`locale-<lang>`) and loaded on demand.
- **No English flash:** On startup, `src/main.tsx` awaits `initI18n()` before mounting React so a saved non-English language in `localStorage` (`fireform-lang`) is loaded before the first paint.
- **Race-safe switching:** `switchLanguage()` tracks a monotonic request ID so rapid switches always end on the last selected language.
- **Error & missing-key fallback:** `fallbackLng` is `'en'`. Missing keys render English, invalid or unreadable stored values default to `'en'`, and dynamic-import failures log a warning and fall back cleanly to `'en'` (with `<html lang="en">`) without persisting the failed choice.
- **Fonts:** Latin languages continue using `Inter`; `html:lang(zh) body` and `html:lang(hi) body` in `src/styles.css` add system CJK and Devanagari font fallbacks without affecting Latin typography metrics.
- **SEO:** Prerendered static HTML files in `dist/` remain in English for crawlers; after hydration, `SeoHead` applies localized `<title>`, `<meta>`, Open Graph, and Twitter tags from the `seo` namespace while leaving `canonical` and `og:url` unchanged.

---

## Deployment

No GitHub Actions deployment workflow is committed in this repository (`.github/workflows/deploy.yml` was removed on `main`, and a root `CNAME` file containing `thefireform.org` is present alongside `public/CNAME`). Deploy the built `dist/` directory using your repository's configured Pages/hosting setup.

The build (`npm run build`) outputs:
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
