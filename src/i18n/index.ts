import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import caAbout from './locales/ca/about.json';
import caDownload from './locales/ca/download.json';
import caDpg from './locales/ca/dpg.json';
import caPrivacy from './locales/ca/privacy.json';
import caProducts from './locales/ca/products.json';
import caSeo from './locales/ca/seo.json';
import caTerms from './locales/ca/terms.json';
import caTranslation from './locales/ca/translation.json';
import enAbout from './locales/en/about.json';
import enDownload from './locales/en/download.json';
import enDpg from './locales/en/dpg.json';
import enPrivacy from './locales/en/privacy.json';
import enProducts from './locales/en/products.json';
import enSeo from './locales/en/seo.json';
import enTerms from './locales/en/terms.json';
import enTranslation from './locales/en/translation.json';
import esAbout from './locales/es/about.json';
import esDownload from './locales/es/download.json';
import esDpg from './locales/es/dpg.json';
import esPrivacy from './locales/es/privacy.json';
import esProducts from './locales/es/products.json';
import esSeo from './locales/es/seo.json';
import esTerms from './locales/es/terms.json';
import esTranslation from './locales/es/translation.json';

export const SUPPORTED_LANGUAGES = ['en', 'es', 'ca'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];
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

function syncDocumentLang(lang: string) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = isSupportedLanguage(lang) ? lang : 'en';
  }
}

function persistLanguage(lang: string) {
  if (!isSupportedLanguage(lang)) return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage write errors
  }
}

if (!i18n.isInitialized) {
  const initialLang = getInitialLanguage();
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
      es: {
        translation: esTranslation,
        download: esDownload,
        dpg: esDpg,
        privacy: esPrivacy,
        terms: esTerms,
        about: esAbout,
        products: esProducts,
        seo: esSeo,
      },
      ca: {
        translation: caTranslation,
        download: caDownload,
        dpg: caDpg,
        privacy: caPrivacy,
        terms: caTerms,
        about: caAbout,
        products: caProducts,
        seo: caSeo,
      },
    },
    lng: initialLang,
    fallbackLng: 'en',
    supportedLngs: [...SUPPORTED_LANGUAGES],
    interpolation: {
      escapeValue: false,
    },
  });

  syncDocumentLang(i18n.resolvedLanguage || initialLang);

  i18n.on('languageChanged', (lng) => {
    const next = isSupportedLanguage(lng) ? lng : 'en';
    syncDocumentLang(next);
    persistLanguage(next);
  });
}

export default i18n;
