export const LANG_STORAGE_KEY = 'sigmoid_lang';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr', hreflang: 'en' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl', hreflang: 'ar' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr', hreflang: 'es' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr', hreflang: 'fr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr', hreflang: 'de' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr', hreflang: 'pt' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr', hreflang: 'ja' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', dir: 'ltr', hreflang: 'ko' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr', hreflang: 'zh' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr', hreflang: 'hi' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', dir: 'ltr', hreflang: 'id' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', dir: 'ltr', hreflang: 'it' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', dir: 'ltr', hreflang: 'nl' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', dir: 'ltr', hreflang: 'tr' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', dir: 'ltr', hreflang: 'pl' },
];

export const LANGUAGE_MAP = Object.fromEntries(
  SUPPORTED_LANGUAGES.map((item) => [item.code, item]),
);

/**
 * Dedicated region-specific landing slugs (e.g., https://sigmoidauto.com/de, /sa, /jp).
 * Each maps to a language and default currency for that market.
 */
export const REGION_ROUTES = {
  // Language & regional market pages
  en: { lang: 'en', currency: null, label: 'Global (English)', hreflang: 'en' },
  ar: { lang: 'ar', currency: 'AED', label: 'MENA (العربية)', hreflang: 'ar' },
  sa: { lang: 'ar', currency: 'AED', label: 'Saudi Arabia (العربية)', hreflang: 'ar-SA' },
  ae: { lang: 'en', currency: 'AED', label: 'UAE (Dubai)', hreflang: 'en-AE' },
  es: { lang: 'es', currency: 'EUR', label: 'España (Español)', hreflang: 'es-ES' },
  mx: { lang: 'es', currency: 'USD', label: 'México & LATAM (Español)', hreflang: 'es-MX' },
  fr: { lang: 'fr', currency: 'EUR', label: 'France (Français)', hreflang: 'fr-FR' },
  de: { lang: 'de', currency: 'EUR', label: 'Deutschland & DACH (Deutsch)', hreflang: 'de-DE' },
  pt: { lang: 'pt', currency: 'EUR', label: 'Portugal (Português)', hreflang: 'pt-PT' },
  br: { lang: 'pt', currency: 'USD', label: 'Brasil (Português)', hreflang: 'pt-BR' },
  ja: { lang: 'ja', currency: 'USD', label: 'Japan (日本語)', hreflang: 'ja' },
  jp: { lang: 'ja', currency: 'USD', label: 'Japan (日本語)', hreflang: 'ja-JP' },
  ko: { lang: 'ko', currency: 'USD', label: 'Korea (한국어)', hreflang: 'ko' },
  kr: { lang: 'ko', currency: 'USD', label: 'South Korea (한국어)', hreflang: 'ko-KR' },
  zh: { lang: 'zh', currency: 'USD', label: '中文', hreflang: 'zh' },
  hi: { lang: 'hi', currency: 'INR', label: 'India (हिन्दी)', hreflang: 'hi-IN' },
  in: { lang: 'en', currency: 'INR', label: 'India (English)', hreflang: 'en-IN' },
  id: { lang: 'id', currency: 'USD', label: 'Indonesia (Bahasa Indonesia)', hreflang: 'id-ID' },
  it: { lang: 'it', currency: 'EUR', label: 'Italia (Italiano)', hreflang: 'it-IT' },
  nl: { lang: 'nl', currency: 'EUR', label: 'Nederland (Nederlands)', hreflang: 'nl-NL' },
  tr: { lang: 'tr', currency: 'USD', label: 'Türkiye (Türkçe)', hreflang: 'tr-TR' },
  pl: { lang: 'pl', currency: 'EUR', label: 'Polska (Polski)', hreflang: 'pl-PL' },
  us: { lang: 'en', currency: 'USD', label: 'United States', hreflang: 'en-US' },
  uk: { lang: 'en', currency: 'GBP', label: 'United Kingdom', hreflang: 'en-GB' },
  sg: { lang: 'en', currency: 'SGD', label: 'Singapore', hreflang: 'en-SG' },
  au: { lang: 'en', currency: 'AUD', label: 'Australia & NZ', hreflang: 'en-AU' },
  ca: { lang: 'en', currency: 'CAD', label: 'Canada', hreflang: 'en-CA' },
};

/**
 * Countries whose primary business/web language is local (for IP geo auto-translation).
 * Bilingual hubs like UAE/India/Netherlands stay in English unless browser language requests local.
 */
export const COUNTRY_TO_LANG = {
  // Arabic-first MENA
  SA: 'ar',
  EG: 'ar',
  QA: 'ar',
  OM: 'ar',
  KW: 'ar',
  BH: 'ar',
  JO: 'ar',
  LB: 'ar',
  IQ: 'ar',
  MA: 'ar',
  DZ: 'ar',
  TN: 'ar',
  // Spanish-first
  ES: 'es',
  MX: 'es',
  CO: 'es',
  AR: 'es',
  CL: 'es',
  PE: 'es',
  EC: 'es',
  GT: 'es',
  CR: 'es',
  UY: 'es',
  PA: 'es',
  DO: 'es',
  VE: 'es',
  // French-first
  FR: 'fr',
  MC: 'fr',
  SN: 'fr',
  CI: 'fr',
  CM: 'fr',
  // German-first
  DE: 'de',
  AT: 'de',
  LI: 'de',
  // Portuguese-first
  BR: 'pt',
  PT: 'pt',
  AO: 'pt',
  MZ: 'pt',
  // East Asia
  JP: 'ja',
  KR: 'ko',
  CN: 'zh',
  TW: 'zh',
  HK: 'zh',
  MO: 'zh',
  // SE Asia & Europe & Eurasia
  ID: 'id',
  IT: 'it',
  TR: 'tr',
  PL: 'pl',
};

const RESERVED_SUBPATHS = new Set(['blog', 'careers', 'privacy', 'terms']);

/**
 * Parses a pathname into { regionSlug, routeConfig, restPath }.
 * Examples:
 *   "/de" -> { regionSlug: "de", routeConfig: {...}, restPath: "/" }
 *   "/ar/blog" -> { regionSlug: "ar", routeConfig: {...}, restPath: "/blog" }
 *   "/blog/my-post" -> { regionSlug: null, routeConfig: null, restPath: "/blog/my-post" }
 */
export function resolveRegionPath(pathname = '/') {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const segments = clean.split('/').filter(Boolean);
  if (segments.length === 0) {
    return { regionSlug: null, routeConfig: null, restPath: '/' };
  }
  const first = segments[0].toLowerCase();
  if (!RESERVED_SUBPATHS.has(first) && REGION_ROUTES[first]) {
    const remaining = segments.slice(1).join('/');
    return {
      regionSlug: first,
      routeConfig: REGION_ROUTES[first],
      restPath: remaining ? `/${remaining}` : '/',
    };
  }
  return { regionSlug: null, routeConfig: null, restPath: clean };
}

export function normalizeLangCode(raw = '') {
  const clean = String(raw || '').trim().toLowerCase().split(/[-_]/)[0];
  return LANGUAGE_MAP[clean] ? clean : null;
}

export function detectLanguage({
  pathname = '/',
  search = '',
  savedLang = '',
  countryCode = '',
  locales = [],
} = {}) {
  const { routeConfig } = resolveRegionPath(pathname);
  if (routeConfig?.lang) return routeConfig.lang;

  try {
    const queryLang = new URLSearchParams(search).get('lang');
    const normalizedQuery = normalizeLangCode(queryLang);
    if (normalizedQuery) return normalizedQuery;
  } catch {
    // Ignore invalid search strings
  }

  const normalizedSaved = normalizeLangCode(savedLang);
  if (normalizedSaved) return normalizedSaved;

  const country = String(countryCode || '').trim().toUpperCase();

  // India loads in English by default unless explicitly requested via /hi, ?lang=hi, or the language switcher.
  if (country === 'IN') {
    return 'en';
  }

  const localeList = Array.isArray(locales) ? locales : [locales];
  for (const loc of localeList) {
    const raw = String(loc || '').trim().toLowerCase();
    if (raw.endsWith('-in')) return 'en';
    const code = normalizeLangCode(loc);
    if (code === 'en') break;
    if (code) return code;
  }

  if (country && COUNTRY_TO_LANG[country]) {
    return COUNTRY_TO_LANG[country];
  }

  return 'en';
}
