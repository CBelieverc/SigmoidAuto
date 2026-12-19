import { resolveRegionPath } from '../i18n/config.js';

export const CURRENCY_STORAGE_KEY = 'sigmoid_currency';
export const CURRENCY_CHANGE_EVENT = 'sigmoid:currency-change';

export const CURRENCIES = {
  INR: {
    code: 'INR',
    symbol: '₹',
    region: 'India',
    label: 'INR (₹)',
    sprintMvpPrice: '₹65,000',
    sprintAuditPrice: '₹35,000',
    budgets: [
      { value: 'under-5', label: 'Under ₹5 Lakh' },
      { value: '5-15', label: '₹5 – 15 Lakh' },
      { value: '15-50', label: '₹15 – 50 Lakh' },
      { value: '50+', label: '₹50 Lakh+' },
    ],
  },
  USD: {
    code: 'USD',
    symbol: '$',
    region: 'US & Global',
    label: 'USD ($)',
    sprintMvpPrice: '$1,800',
    sprintAuditPrice: '$900',
    budgets: [
      { value: 'under-5', label: 'Under $5k' },
      { value: '5-15', label: '$5k – $15k' },
      { value: '15-50', label: '$15k – $50k' },
      { value: '50+', label: '$50k+' },
    ],
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    region: 'UK',
    label: 'GBP (£)',
    sprintMvpPrice: '£1,500',
    sprintAuditPrice: '£750',
    budgets: [
      { value: 'under-5', label: 'Under £5k' },
      { value: '5-15', label: '£5k – £15k' },
      { value: '15-50', label: '£15k – £50k' },
      { value: '50+', label: '£50k+' },
    ],
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    region: 'Europe',
    label: 'EUR (€)',
    sprintMvpPrice: '€1,800',
    sprintAuditPrice: '€900',
    budgets: [
      { value: 'under-5', label: 'Under €5k' },
      { value: '5-15', label: '€5k – €15k' },
      { value: '15-50', label: '€15k – €50k' },
      { value: '50+', label: '€50k+' },
    ],
  },
  AED: {
    code: 'AED',
    symbol: 'AED',
    region: 'UAE',
    label: 'AED',
    sprintMvpPrice: 'AED 6,800',
    sprintAuditPrice: 'AED 3,500',
    budgets: [
      { value: 'under-5', label: 'Under AED 20k' },
      { value: '5-15', label: 'AED 20k – 60k' },
      { value: '15-50', label: 'AED 60k – 180k' },
      { value: '50+', label: 'AED 180k+' },
    ],
  },
  SGD: {
    code: 'SGD',
    symbol: 'S$',
    region: 'Singapore',
    label: 'SGD (S$)',
    sprintMvpPrice: 'S$2,400',
    sprintAuditPrice: 'S$1,200',
    budgets: [
      { value: 'under-5', label: 'Under S$8k' },
      { value: '5-15', label: 'S$8k – S$25k' },
      { value: '15-50', label: 'S$25k – S$75k' },
      { value: '50+', label: 'S$75k+' },
    ],
  },
  AUD: {
    code: 'AUD',
    symbol: 'A$',
    region: 'Australia & NZ',
    label: 'AUD (A$)',
    sprintMvpPrice: 'A$2,800',
    sprintAuditPrice: 'A$1,400',
    budgets: [
      { value: 'under-5', label: 'Under A$8k' },
      { value: '5-15', label: 'A$8k – A$25k' },
      { value: '15-50', label: 'A$25k – A$75k' },
      { value: '50+', label: 'A$75k+' },
    ],
  },
  CAD: {
    code: 'CAD',
    symbol: 'C$',
    region: 'Canada',
    label: 'CAD (C$)',
    sprintMvpPrice: 'C$2,500',
    sprintAuditPrice: 'C$1,250',
    budgets: [
      { value: 'under-5', label: 'Under C$8k' },
      { value: '5-15', label: 'C$8k – C$25k' },
      { value: '15-50', label: 'C$25k – C$75k' },
      { value: '50+', label: 'C$75k+' },
    ],
  },
};

const EUR_TIMEZONES = new Set([
  'Europe/Amsterdam',
  'Europe/Athens',
  'Europe/Berlin',
  'Europe/Brussels',
  'Europe/Copenhagen',
  'Europe/Dublin',
  'Europe/Helsinki',
  'Europe/Lisbon',
  'Europe/Luxembourg',
  'Europe/Madrid',
  'Europe/Oslo',
  'Europe/Paris',
  'Europe/Prague',
  'Europe/Rome',
  'Europe/Stockholm',
  'Europe/Vienna',
  'Europe/Warsaw',
  'Europe/Zurich',
]);

const CAD_TIMEZONES = new Set([
  'America/Edmonton',
  'America/Halifax',
  'America/Moncton',
  'America/Montreal',
  'America/Regina',
  'America/St_Johns',
  'America/Toronto',
  'America/Vancouver',
  'America/Winnipeg',
]);

const AED_TIMEZONES = new Set([
  'Asia/Dubai',
  'Asia/Muscat',
  'Asia/Qatar',
  'Asia/Riyadh',
  'Asia/Bahrain',
  'Asia/Kuwait',
]);

const COUNTRY_TO_CURRENCY = {
  IN: 'INR',
  US: 'USD',
  GB: 'GBP',
  UK: 'GBP',
  AE: 'AED',
  SA: 'AED',
  QA: 'AED',
  OM: 'AED',
  BH: 'AED',
  KW: 'AED',
  SG: 'SGD',
  AU: 'AUD',
  NZ: 'AUD',
  CA: 'CAD',
  AT: 'EUR',
  BE: 'EUR',
  CH: 'EUR',
  CY: 'EUR',
  CZ: 'EUR',
  DE: 'EUR',
  DK: 'EUR',
  EE: 'EUR',
  ES: 'EUR',
  FI: 'EUR',
  FR: 'EUR',
  GR: 'EUR',
  HR: 'EUR',
  IE: 'EUR',
  IT: 'EUR',
  LT: 'EUR',
  LU: 'EUR',
  LV: 'EUR',
  MT: 'EUR',
  NL: 'EUR',
  NO: 'EUR',
  PL: 'EUR',
  PT: 'EUR',
  RO: 'EUR',
  SE: 'EUR',
  SI: 'EUR',
  SK: 'EUR',
};

export function parseCloudflareTraceCountry(traceText = '') {
  const match = String(traceText || '').match(/^loc=([A-Z]{2})$/m);
  return match ? match[1] : '';
}

/**
 * Detects the best-matching currency code from IP country code, timezone, and locale inputs.
 * Falls back to USD when running outside a matching region.
 */
export function detectCurrencyCode({ countryCode = '', timeZone = '', locales = [] } = {}) {
  const country = String(countryCode || '').trim().toUpperCase();
  if (country && COUNTRY_TO_CURRENCY[country]) {
    return COUNTRY_TO_CURRENCY[country];
  }

  const tz = String(timeZone || '').trim();
  const localeList = (Array.isArray(locales) ? locales : [locales])
    .filter(Boolean)
    .map((l) => String(l).toLowerCase());

  if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return 'INR';
  if (tz === 'Europe/London' || tz === 'Europe/Belfast') return 'GBP';
  if (EUR_TIMEZONES.has(tz)) return 'EUR';
  if (AED_TIMEZONES.has(tz)) return 'AED';
  if (tz === 'Asia/Singapore') return 'SGD';
  if (tz.startsWith('Australia/') || tz === 'Pacific/Auckland') return 'AUD';
  if (CAD_TIMEZONES.has(tz)) return 'CAD';

  for (const loc of localeList) {
    if (loc.endsWith('-in') || loc === 'hi' || loc.startsWith('hi-')) return 'INR';
    if (loc.endsWith('-gb')) return 'GBP';
    if (loc.endsWith('-ae') || loc.endsWith('-sa')) return 'AED';
    if (loc.endsWith('-sg')) return 'SGD';
    if (loc.endsWith('-au') || loc.endsWith('-nz')) return 'AUD';
    if (loc.endsWith('-ca')) return 'CAD';
    if (
      loc.endsWith('-de') ||
      loc.endsWith('-fr') ||
      loc.endsWith('-nl') ||
      loc.endsWith('-es') ||
      loc.endsWith('-it') ||
      loc.endsWith('-ie') ||
      loc.endsWith('-pt')
    ) {
      return 'EUR';
    }
  }

  return 'USD';
}

export function hasManualCurrencyOverride() {
  if (typeof window === 'undefined') return false;
  try {
    const { routeConfig } = resolveRegionPath(window.location.pathname);
    if (routeConfig?.currency && CURRENCIES[routeConfig.currency]) return true;

    const queryCode = new URLSearchParams(window.location.search).get('currency')?.toUpperCase();
    if (queryCode && CURRENCIES[queryCode]) return true;

    const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY)?.toUpperCase();
    if (saved && CURRENCIES[saved]) return true;
  } catch {
    // Ignore storage/URL access errors
  }
  return false;
}

export function getInitialCurrencyCode() {
  if (typeof window === 'undefined') return 'USD';

  try {
    const queryCode = new URLSearchParams(window.location.search).get('currency')?.toUpperCase();
    if (queryCode && CURRENCIES[queryCode]) return queryCode;

    const { routeConfig } = resolveRegionPath(window.location.pathname);
    if (routeConfig?.currency && CURRENCIES[routeConfig.currency]) return routeConfig.currency;

    const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY)?.toUpperCase();
    if (saved && CURRENCIES[saved]) return saved;
  } catch {
    // Ignore storage/URL access errors in restricted environments
  }

  let timeZone = '';
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    timeZone = '';
  }

  const locales =
    typeof navigator !== 'undefined'
      ? navigator.languages?.length
        ? navigator.languages
        : [navigator.language]
      : [];

  return detectCurrencyCode({ timeZone, locales });
}
