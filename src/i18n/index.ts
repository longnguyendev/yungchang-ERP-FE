import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import viTranslation from './locales/vi/translation.json';
import enTranslation from './locales/en/translation.json';
import zhHantTranslation from './locales/zh-Hant/translation.json';

export const defaultNS = 'translation';
export const resources = {
  vi: { translation: viTranslation },
  en: { translation: enTranslation },
  'zh-Hant': { translation: zhHantTranslation },
} as const;

export const supportedLngs = ['vi', 'en', 'zh-Hant'] as const;
export type SupportedLanguage = (typeof supportedLngs)[number];

function convertDetectedLanguage(lng: string): string {
  // Map Chinese variants to zh-Hant
  if (lng.startsWith('zh')) return 'zh-Hant';
  // Map English variants to en
  if (lng.startsWith('en')) return 'en';
  // Map Vietnamese variants to vi
  if (lng.startsWith('vi')) return 'vi';
  // For anything else, just check if it's supported
  if (supportedLngs.includes(lng as SupportedLanguage)) return lng;
  return 'vi'; // fallback
}

i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    defaultNS,
    fallbackLng: 'vi',
    supportedLngs: [...supportedLngs],
    interpolation: {
      escapeValue: false, // React already handles XSS
    },
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: 'i18nextLng',
      caches: ['localStorage'],
      convertDetectedLanguage,
    },
    returnObjects: false,
  });

export default i18next;
