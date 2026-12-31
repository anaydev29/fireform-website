import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const metaPath = path.join(rootDir, 'src', 'data', 'route-meta.json');

const SEO_BLOCK_RE = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function buildSeoBlock(meta) {
  const lines = ['<!-- seo:start -->'];
  lines.push(`    <title>${escapeHtml(meta.title)}</title>`);

  const addMeta = (attr, key, value) => {
    if (value) {
      lines.push(`    <meta ${attr}="${key}" content="${escapeHtml(value)}" />`);
    }
  };

  addMeta('name', 'description', meta.description);
  addMeta('name', 'keywords', meta.keywords);
  addMeta('name', 'author', meta.author);
  addMeta('name', 'robots', meta.robots);
  addMeta('name', 'theme-color', meta.themeColor);

  if (meta.canonical) {
    lines.push(`    <link rel="canonical" href="${escapeHtml(meta.canonical)}" />`);
  }

  addMeta('property', 'og:type', meta.og?.type);
  addMeta('property', 'og:site_name', meta.og?.siteName);
  addMeta('property', 'og:url', meta.og?.url);
  addMeta('property', 'og:title', meta.og?.title);
  addMeta('property', 'og:description', meta.og?.description);
  addMeta('property', 'og:image', meta.og?.image);
  addMeta('property', 'og:image:width', meta.og?.imageWidth);
  addMeta('property', 'og:image:height', meta.og?.imageHeight);
  addMeta('property', 'og:image:alt', meta.og?.imageAlt);

  addMeta('name', 'twitter:card', meta.twitter?.card);
  addMeta('name', 'twitter:title', meta.twitter?.title);
  addMeta('name', 'twitter:description', meta.twitter?.description);
  addMeta('name', 'twitter:image', meta.twitter?.image);

  for (const ld of meta.jsonLd ?? []) {
    lines.push(`    <script type="application/ld+json">${JSON.stringify(ld)}</script>`);
  }

  lines.push('    <!-- seo:end -->');
  return lines.join('\n');
}

const templatePath = path.join(distDir, 'index.html');
if (!fs.existsSync(templatePath)) {
  throw new Error(`Missing build output: ${templatePath}`);
}

const template = fs.readFileSync(templatePath, 'utf8');
if (!SEO_BLOCK_RE.test(template)) {
  throw new Error('Could not find <!-- seo:start --> ... <!-- seo:end --> markers in dist/index.html');
}

const routeMeta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
const routes = Object.keys(routeMeta);

for (const route of routes) {
  const meta = routeMeta[route];
  let html = template.replace(SEO_BLOCK_RE, buildSeoBlock(meta));

  if (route === '/') {
    fs.writeFileSync(templatePath, html, 'utf8');
    continue;
  }

  // Non-home routes use body class "document-page"
  html = html.replace('<body id="top" class="home">', '<body id="top" class="document-page">');

  const routeDir = path.join(distDir, route.replace(/^\/+/, ''));
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
}

// SPA fallback for GitHub Pages
fs.copyFileSync(templatePath, path.join(distDir, '404.html'));

// Verify static .html redirect files were copied from public/
const requiredRedirects = ['download.html', 'dpg.html', 'privacy.html', 'terms.html'];
for (const file of requiredRedirects) {
  const fullPath = path.join(distDir, file);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing static redirect file in dist/: ${file}`);
  }
}

console.log(`Prerendered ${routes.length} routes + 404.html and verified ${requiredRedirects.length} .html redirects.`);
