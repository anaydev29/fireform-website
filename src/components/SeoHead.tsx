import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getRouteMeta, normalizePath } from '../data/routes';

function setMetaTag(attr: 'name' | 'property', key: string, content: string | null | undefined) {
  const selector = `meta[${attr}="${key}"]`;
  const existing = document.head.querySelector<HTMLMetaElement>(selector);
  if (!content) {
    existing?.remove();
    return;
  }
  const el = existing ?? document.createElement('meta');
  el.setAttribute(attr, key);
  el.setAttribute('content', content);
  if (!existing) document.head.appendChild(el);
}

function setCanonical(href: string | null | undefined) {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    existing?.remove();
    return;
  }
  const el = existing ?? document.createElement('link');
  el.setAttribute('rel', 'canonical');
  el.setAttribute('href', href);
  if (!existing) document.head.appendChild(el);
}

interface LocalizedSeoEntry {
  title?: string;
  description?: string;
  keywords?: string;
  og?: {
    title?: string;
    description?: string;
    imageAlt?: string;
  };
  twitter?: {
    title?: string;
    description?: string;
  };
}

export function SeoHead() {
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation(['translation', 'seo']);

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    if (!meta) {
      document.title = t('notFound.metaTitle');
      setMetaTag('name', 'robots', 'noindex, follow');
      setCanonical(null);
      return;
    }

    const normalized = normalizePath(pathname);
    const seoBundle = i18n.getResourceBundle(i18n.resolvedLanguage || 'en', 'seo') as
      | Record<string, LocalizedSeoEntry>
      | undefined;
    const enBundle = i18n.getResourceBundle('en', 'seo') as
      | Record<string, LocalizedSeoEntry>
      | undefined;
    const localized = seoBundle?.[normalized] ?? enBundle?.[normalized];

    document.title = localized?.title ?? meta.title;
    setMetaTag('name', 'description', localized?.description ?? meta.description);
    setMetaTag('name', 'keywords', localized?.keywords ?? meta.keywords);
    setMetaTag('name', 'author', meta.author);
    setMetaTag('name', 'robots', meta.robots);
    setMetaTag('name', 'theme-color', meta.themeColor);
    setCanonical(meta.canonical);

    setMetaTag('property', 'og:type', meta.og.type);
    setMetaTag('property', 'og:site_name', meta.og.siteName);
    setMetaTag('property', 'og:url', meta.og.url);
    setMetaTag('property', 'og:title', localized?.og?.title ?? meta.og.title);
    setMetaTag('property', 'og:description', localized?.og?.description ?? meta.og.description);
    setMetaTag('property', 'og:image', meta.og.image);
    setMetaTag('property', 'og:image:width', meta.og.imageWidth);
    setMetaTag('property', 'og:image:height', meta.og.imageHeight);
    setMetaTag('property', 'og:image:alt', localized?.og?.imageAlt ?? meta.og.imageAlt);

    setMetaTag('name', 'twitter:card', meta.twitter.card);
    setMetaTag('name', 'twitter:title', localized?.twitter?.title ?? meta.twitter.title);
    setMetaTag(
      'name',
      'twitter:description',
      localized?.twitter?.description ?? meta.twitter.description,
    );
    setMetaTag('name', 'twitter:image', meta.twitter.image);

    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((n) => n.remove());
    for (const entry of meta.jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(entry);
      document.head.appendChild(script);
    }
  }, [pathname, i18n.resolvedLanguage, i18n, t]);

  return null;
}
