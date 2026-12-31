import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enAbout from './locales/en/about.json';
import enDownload from './locales/en/download.json';
import enDpg from './locales/en/dpg.json';
import enPrivacy from './locales/en/privacy.json';
import enProducts from './locales/en/products.json';
import enSeo from './locales/en/seo.json';
import enTerms from './locales/en/terms.json';
import enTranslation from './locales/en/translation.json';

export const SUPPORTED_LANGUAGES = ['en', 'es', 'ca', 'zh', 'pt', 'hi', 'fr'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];
export type LazyLanguage = Exclude<SupportedLanguage, 'en'>;

export const I18N_NAMESPACES = [
  'translation',
  'download',
  'dpg',
  'privacy',
  'terms',
  'about',
  'products',
  'seo',
] as const;
export type I18nNamespace = (typeof I18N_NAMESPACES)[number];
export type LocaleBundles = Record<I18nNamespace, Record<string, unknown>>;

export const LANG_STORAGE_KEY = 'fireform-lang';

function isSupportedLanguage(value: unknown): value is SupportedLanguage {
  return typeof value === 'string' && (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

export function getInitialLanguage(): SupportedLanguage {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isSupportedLanguage(stored)) return stored;
  } catch {
    // Ignore storage access errors (e.g. private browsing restrictions)
  }
  return 'en';
}

function syncDocumentLang(lang: SupportedLanguage) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

function persistLanguage(lang: SupportedLanguage) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage write errors
  }
}

type JsonModule = { default: Record<string, unknown> };

function fromTuple(
  modules: [
    JsonModule,
    JsonModule,
    JsonModule,
    JsonModule,
    JsonModule,
    JsonModule,
    JsonModule,
    JsonModule,
  ],
): LocaleBundles {
  return {
    translation: modules[0].default,
    download: modules[1].default,
    dpg: modules[2].default,
    privacy: modules[3].default,
    terms: modules[4].default,
    about: modules[5].default,
    products: modules[6].default,
    seo: modules[7].default,
  };
}

const DEFAULT_LOCALE_LOADERS: Record<LazyLanguage, () => Promise<LocaleBundles>> = {
  es: () =>
    Promise.all([
      import('./locales/es/translation.json'),
      import('./locales/es/download.json'),
      import('./locales/es/dpg.json'),
      import('./locales/es/privacy.json'),
      import('./locales/es/terms.json'),
      import('./locales/es/about.json'),
      import('./locales/es/products.json'),
      import('./locales/es/seo.json'),
    ]).then(fromTuple),
  ca: () =>
    Promise.all([
      import('./locales/ca/translation.json'),
      import('./locales/ca/download.json'),
      import('./locales/ca/dpg.json'),
      import('./locales/ca/privacy.json'),
      import('./locales/ca/terms.json'),
      import('./locales/ca/about.json'),
      import('./locales/ca/products.json'),
      import('./locales/ca/seo.json'),
    ]).then(fromTuple),
  zh: () =>
    Promise.all([
      import('./locales/zh/translation.json'),
      import('./locales/zh/download.json'),
      import('./locales/zh/dpg.json'),
      import('./locales/zh/privacy.json'),
      import('./locales/zh/terms.json'),
      import('./locales/zh/about.json'),
      import('./locales/zh/products.json'),
      import('./locales/zh/seo.json'),
    ]).then(fromTuple),
  pt: () =>
    Promise.all([
      import('./locales/pt/translation.json'),
      import('./locales/pt/download.json'),
      import('./locales/pt/dpg.json'),
      import('./locales/pt/privacy.json'),
      import('./locales/pt/terms.json'),
      import('./locales/pt/about.json'),
      import('./locales/pt/products.json'),
      import('./locales/pt/seo.json'),
    ]).then(fromTuple),
  hi: () =>
    Promise.all([
      import('./locales/hi/translation.json'),
      import('./locales/hi/download.json'),
      import('./locales/hi/dpg.json'),
      import('./locales/hi/privacy.json'),
      import('./locales/hi/terms.json'),
      import('./locales/hi/about.json'),
      import('./locales/hi/products.json'),
      import('./locales/hi/seo.json'),
    ]).then(fromTuple),
  fr: () =>
    Promise.all([
      import('./locales/fr/translation.json'),
      import('./locales/fr/download.json'),
      import('./locales/fr/dpg.json'),
      import('./locales/fr/privacy.json'),
      import('./locales/fr/terms.json'),
      import('./locales/fr/about.json'),
      import('./locales/fr/products.json'),
      import('./locales/fr/seo.json'),
    ]).then(fromTuple),
};

export type LocaleLoaderFn = (lang: LazyLanguage) => Promise<LocaleBundles>;

let customLoader: LocaleLoaderFn | null = null;
const loadedLocales = new Set<SupportedLanguage>(['en']);
const inFlightLoads = new Map<LazyLanguage, Promise<void>>();
let latestSwitchRequestId = 0;
let skipNextPersist = false;

export function setLocaleLoaderForTesting(loader: LocaleLoaderFn | null) {
  customLoader = loader;
}

export function resetLocaleCacheForTesting(lang?: LazyLanguage) {
  if (lang) {
    loadedLocales.delete(lang);
    inFlightLoads.delete(lang);
    for (const ns of I18N_NAMESPACES) {
      i18n.removeResourceBundle(lang, ns);
    }
    return;
  }
  for (const key of Object.keys(DEFAULT_LOCALE_LOADERS) as LazyLanguage[]) {
    loadedLocales.delete(key);
    inFlightLoads.delete(key);
    for (const ns of I18N_NAMESPACES) {
      i18n.removeResourceBundle(key, ns);
    }
  }
}

export function loadLocale(lang: SupportedLanguage): Promise<void> {
  if (lang === 'en' || loadedLocales.has(lang)) {
    return Promise.resolve();
  }

  const existing = inFlightLoads.get(lang);
  if (existing) return existing;

  const loader = customLoader ? () => customLoader!(lang) : DEFAULT_LOCALE_LOADERS[lang];
  const promise = loader()
    .then((bundles) => {
      for (const ns of I18N_NAMESPACES) {
        if (bundles[ns]) {
          i18n.addResourceBundle(lang, ns, bundles[ns], true, true);
        }
      }
      loadedLocales.add(lang);
    })
    .finally(() => {
      inFlightLoads.delete(lang);
    });

  inFlightLoads.set(lang, promise);
  return promise;
}

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: {
        translation: enTranslation,
        download: enDownload,
        dpg: enDpg,
        privacy: enPrivacy,
        terms: enTerms,
        about: enAbout,
        products: enProducts,
        seo: enSeo,
      },
    },
    lng: 'en',
    fallbackLng: 'en',
    supportedLngs: [...SUPPORTED_LANGUAGES],
    partialBundledLanguages: true,
    interpolation: {
      escapeValue: false,
    },
  });

  syncDocumentLang('en');

  i18n.on('languageChanged', (lng) => {
    const next = isSupportedLanguage(lng) ? lng : 'en';
    syncDocumentLang(next);
    if (skipNextPersist) {
      skipNextPersist = false;
      return;
    }
    persistLanguage(next);
  });
}

export async function switchLanguage(
  rawLang: string,
  options: { persist?: boolean } = {},
): Promise<SupportedLanguage> {
  const target: SupportedLanguage = isSupportedLanguage(rawLang) ? rawLang : 'en';
  const requestId = ++latestSwitchRequestId;
  const shouldPersist = options.persist ?? true;

  if (target === 'en') {
    skipNextPersist = !shouldPersist;
    try {
      await i18n.changeLanguage('en');
    } finally {
      skipNextPersist = false;
    }
    syncDocumentLang('en');
    return 'en';
  }

  try {
    await loadLocale(target);
  } catch (error) {
    if (requestId !== latestSwitchRequestId) {
      return isSupportedLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : 'en';
    }
    console.warn(`Failed to load locale "${target}", falling back to "en".`, error);
    skipNextPersist = true;
    try {
      await i18n.changeLanguage('en');
    } finally {
      skipNextPersist = false;
    }
    syncDocumentLang('en');
    return 'en';
  }

  if (requestId !== latestSwitchRequestId) {
    return isSupportedLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : 'en';
  }

  skipNextPersist = !shouldPersist;
  try {
    await i18n.changeLanguage(target);
  } finally {
    skipNextPersist = false;
  }
  syncDocumentLang(target);
  return target;
}

export async function initI18n(): Promise<SupportedLanguage> {
  const initialLang = getInitialLanguage();
  syncDocumentLang(initialLang);
  if (initialLang === 'en') {
    return 'en';
  }
  return switchLanguage(initialLang, { persist: false });
}

export default i18n;
