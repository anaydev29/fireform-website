import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import about from './locales/about.json';
import download from './locales/download.json';
import dpg from './locales/dpg.json';
import en from './locales/en.json';
import privacy from './locales/privacy.json';
import products from './locales/products.json';
import terms from './locales/terms.json';

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: {
        translation: en,
        download,
        dpg,
        privacy,
        terms,
        about,
        products,
      },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });
}

export default i18n;
