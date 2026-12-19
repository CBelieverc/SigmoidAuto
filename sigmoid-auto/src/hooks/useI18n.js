import { useContext } from 'react';
import { I18nContext } from '../context/i18nContextObject';
import { EN_UI } from '../i18n/en';
import { LANGUAGE_MAP, SUPPORTED_LANGUAGES } from '../i18n/config';

const FALLBACK_VALUE = {
  lang: 'en',
  dir: 'ltr',
  isRtl: false,
  localeMeta: LANGUAGE_MAP.en,
  regionSlug: null,
  routeConfig: null,
  routePrefix: '',
  restPath: '/',
  supportedLanguages: SUPPORTED_LANGUAGES,
  ui: EN_UI,
  localizeArray: (_k, arr) => arr,
  localizeObject: (_k, obj) => obj,
  localizeBlog: (p) => p,
  localizeBlogs: (arr) => arr,
  setLanguage: () => {},
};

export function useI18n() {
  const ctx = useContext(I18nContext);
  return ctx || FALLBACK_VALUE;
}
