export const LANG_STORAGE_KEY = 'sigmoid_lang';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr', hreflang: 'en' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl', hreflang: 'ar' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', dir: 'rtl', hreflang: 'he' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr', hreflang: 'es' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr', hreflang: 'fr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr', hreflang: 'de' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr', hreflang: 'pt' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr', hreflang: 'ja' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', dir: 'ltr', hreflang: 'ko' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr', hreflang: 'zh' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr', hreflang: 'hi' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', dir: 'ltr', hreflang: 'th' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', dir: 'ltr', hreflang: 'vi' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', dir: 'ltr', hreflang: 'id' },
  { code: 'ms', name: 'Malay', nativeName: 'Bahasa Melayu', dir: 'ltr', hreflang: 'ms' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', dir: 'ltr', hreflang: 'it' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', dir: 'ltr', hreflang: 'nl' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', dir: 'ltr', hreflang: 'sv' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk', dir: 'ltr', hreflang: 'da' },
  { code: 'no', name: 'Norwegian', nativeName: 'Norsk', dir: 'ltr', hreflang: 'no' },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi', dir: 'ltr', hreflang: 'fi' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', dir: 'ltr', hreflang: 'pl' },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština', dir: 'ltr', hreflang: 'cs' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română', dir: 'ltr', hreflang: 'ro' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', dir: 'ltr', hreflang: 'el' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', dir: 'ltr', hreflang: 'tr' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr', hreflang: 'ru' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', dir: 'ltr', hreflang: 'uk' },
];

export const LANGUAGE_MAP = Object.fromEntries(
  SUPPORTED_LANGUAGES.map((item) => [item.code, item]),
);

/** Maps ISO language code -> default URL route slug when different (e.g. uk -> /ua so /uk stays United Kingdom). */
export const LANG_TO_ROUTE_SLUG = {
  uk: 'ua',
};

/**
 * Dedicated region-specific landing slugs (e.g., https://sigmoidauto.com/de, /sa, /jp, /th, /se).
 * Each maps to a language and default currency for that market.
 */
export const REGION_ROUTES = {
  en: { lang: 'en', currency: null, label: 'Global (English)', hreflang: 'en' },
  ar: { lang: 'ar', currency: 'AED', label: 'MENA (العربية)', hreflang: 'ar' },
  sa: { lang: 'ar', currency: 'AED', label: 'Saudi Arabia (العربية)', hreflang: 'ar-SA' },
  ae: { lang: 'en', currency: 'AED', label: 'UAE (Dubai)', hreflang: 'en-AE' },
  he: { lang: 'he', currency: 'USD', label: 'עברית', hreflang: 'he' },
  il: { lang: 'he', currency: 'USD', label: 'Israel (עברית)', hreflang: 'he-IL' },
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
  th: { lang: 'th', currency: 'USD', label: 'Thailand (ไทย)', hreflang: 'th-TH' },
  vi: { lang: 'vi', currency: 'USD', label: 'Vietnam (Tiếng Việt)', hreflang: 'vi-VN' },
  id: { lang: 'id', currency: 'USD', label: 'Indonesia (Bahasa Indonesia)', hreflang: 'id-ID' },
  ms: { lang: 'ms', currency: 'USD', label: 'Bahasa Melayu', hreflang: 'ms' },
  my: { lang: 'ms', currency: 'USD', label: 'Malaysia (Bahasa Melayu)', hreflang: 'ms-MY' },
  it: { lang: 'it', currency: 'EUR', label: 'Italia (Italiano)', hreflang: 'it-IT' },
  nl: { lang: 'nl', currency: 'EUR', label: 'Nederland (Nederlands)', hreflang: 'nl-NL' },
  sv: { lang: 'sv', currency: 'EUR', label: 'Svenska', hreflang: 'sv' },
  se: { lang: 'sv', currency: 'EUR', label: 'Sverige (Svenska)', hreflang: 'sv-SE' },
  da: { lang: 'da', currency: 'EUR', label: 'Dansk', hreflang: 'da' },
  dk: { lang: 'da', currency: 'EUR', label: 'Danmark (Dansk)', hreflang: 'da-DK' },
  no: { lang: 'no', currency: 'EUR', label: 'Norge (Norsk)', hreflang: 'nb-NO' },
  fi: { lang: 'fi', currency: 'EUR', label: 'Suomi (Suomi)', hreflang: 'fi-FI' },
  pl: { lang: 'pl', currency: 'EUR', label: 'Polska (Polski)', hreflang: 'pl-PL' },
  cs: { lang: 'cs', currency: 'EUR', label: 'Čeština', hreflang: 'cs' },
  cz: { lang: 'cs', currency: 'EUR', label: 'Česko (Čeština)', hreflang: 'cs-CZ' },
  ro: { lang: 'ro', currency: 'EUR', label: 'România (Română)', hreflang: 'ro-RO' },
  el: { lang: 'el', currency: 'EUR', label: 'Ελληνικά', hreflang: 'el' },
  gr: { lang: 'el', currency: 'EUR', label: 'Ελλάδα (Ελληνικά)', hreflang: 'el-GR' },
  tr: { lang: 'tr', currency: 'USD', label: 'Türkiye (Türkçe)', hreflang: 'tr-TR' },
  ru: { lang: 'ru', currency: 'USD', label: 'Русский', hreflang: 'ru' },
  ua: { lang: 'uk', currency: 'USD', label: 'Україна (Українська)', hreflang: 'uk-UA' },
  us: { lang: 'en', currency: 'USD', label: 'United States', hreflang: 'en-US' },
  uk: { lang: 'en', currency: 'GBP', label: 'United Kingdom', hreflang: 'en-GB' },
  sg: { lang: 'en', currency: 'SGD', label: 'Singapore', hreflang: 'en-SG' },
  au: { lang: 'en', currency: 'AUD', label: 'Australia & NZ', hreflang: 'en-AU' },
  ca: { lang: 'en', currency: 'CAD', label: 'Canada', hreflang: 'en-CA' },
};

/**
 * Countries whose primary business/web language is local (for IP geo auto-translation).
 * English-first hubs (US, UK, IN, AU, SG, IE, ZA, AE, MY) stay in English unless selected.
 */
export const COUNTRY_TO_LANG = {
  // MENA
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
  IL: 'he',
  // Spanish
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
  // French
  FR: 'fr',
  MC: 'fr',
  SN: 'fr',
  CI: 'fr',
  CM: 'fr',
  // German
  DE: 'de',
  AT: 'de',
  LI: 'de',
  // Portuguese
  BR: 'pt',
  PT: 'pt',
  AO: 'pt',
  MZ: 'pt',
  // East & Southeast Asia
  JP: 'ja',
  KR: 'ko',
  CN: 'zh',
  TW: 'zh',
  HK: 'zh',
  MO: 'zh',
  TH: 'th',
  VN: 'vi',
  ID: 'id',
  // Europe & Nordics & Eurasia
  IT: 'it',
  SE: 'sv',
  DK: 'da',
  NO: 'no',
  FI: 'fi',
  PL: 'pl',
  CZ: 'cs',
  RO: 'ro',
  GR: 'el',
  CY: 'el',
  TR: 'tr',
  RU: 'ru',
  KZ: 'ru',
  BY: 'ru',
  UA: 'uk',
};

const RESERVED_SUBPATHS = new Set(['blog', 'careers', 'privacy', 'terms']);

/**
 * Parses a pathname into { regionSlug, routeConfig, restPath }.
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
  const alias = clean === 'nb' || clean === 'nn' ? 'no' : clean === 'iw' ? 'he' : clean;
  return LANGUAGE_MAP[alias] ? alias : null;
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
