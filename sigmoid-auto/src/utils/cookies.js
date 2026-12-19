export const COOKIE_CONSENT_NAME = 'sigmoid_cookie_consent';
export const COOKIE_VID_NAME = 'sigmoid_vid';
export const COOKIE_ATTR_NAME = 'sigmoid_attribution';
export const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days

export const DEFAULT_CONSENT = {
  necessary: true,
  analytics: false,
  updatedAt: null,
};

export function parseCookieConsent(rawValue) {
  if (!rawValue || typeof rawValue !== 'string') return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(rawValue));
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
    };
  } catch {
    return null;
  }
}

export function serializeCookieConsent(consent) {
  const payload = {
    necessary: true,
    analytics: Boolean(consent?.analytics),
    updatedAt: consent?.updatedAt || new Date().toISOString(),
  };
  return encodeURIComponent(JSON.stringify(payload));
}

export function readCookie(name) {
  if (typeof document === 'undefined') return '';
  const prefix = `${name}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return trimmed.slice(prefix.length);
    }
  }
  return '';
}

function writeCookie(name, rawValue, maxAgeSeconds = COOKIE_MAX_AGE_SECONDS) {
  if (typeof document === 'undefined') return;
  const secure = typeof window !== 'undefined' && window.location?.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${rawValue}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secure}`;
}

function deleteCookie(name) {
  if (typeof document === 'undefined') return;
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export function getCookieConsent() {
  if (typeof window === 'undefined') return null;
  const fromCookie = parseCookieConsent(readCookie(COOKIE_CONSENT_NAME));
  if (fromCookie) return fromCookie;
  try {
    return parseCookieConsent(window.localStorage.getItem(COOKIE_CONSENT_NAME) || '');
  } catch {
    return null;
  }
}

export function saveCookieConsent(consent) {
  const normalized = {
    necessary: true,
    analytics: Boolean(consent?.analytics),
    updatedAt: new Date().toISOString(),
  };
  writeCookie(COOKIE_CONSENT_NAME, serializeCookieConsent(normalized));
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_NAME, encodeURIComponent(JSON.stringify(normalized)));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    if (!normalized.analytics) {
      deleteCookie(COOKIE_VID_NAME);
      deleteCookie(COOKIE_ATTR_NAME);
    }
    window.dispatchEvent(new CustomEvent('sigmoid:cookie-consent', { detail: normalized }));
  }
  return normalized;
}

export function openCookieSettings() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('sigmoid:open-cookie-settings'));
  }
}

export function extractUtmParams(search = '') {
  const params = new URLSearchParams(search || '');
  const utm_source = params.get('utm_source') || params.get('ref') || '';
  const utm_medium = params.get('utm_medium') || '';
  const utm_campaign = params.get('utm_campaign') || '';
  return { utm_source, utm_medium, utm_campaign };
}

export function parseAttribution(rawValue) {
  if (!rawValue || typeof rawValue !== 'string') return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(rawValue));
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function generateVisitorId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `sa_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function captureAttribution(pathname = '/', search = '') {
  if (typeof window === 'undefined') return null;
  const consent = getCookieConsent();
  if (!consent?.analytics) return null;

  let vid = readCookie(COOKIE_VID_NAME);
  if (!vid) {
    vid = generateVisitorId();
    writeCookie(COOKIE_VID_NAME, encodeURIComponent(vid));
  }

  const existing = parseAttribution(readCookie(COOKIE_ATTR_NAME)) || {};
  const utms = extractUtmParams(search);
  const referrerHost = (() => {
    try {
      if (!document.referrer) return '';
      const host = new URL(document.referrer).hostname;
      return host === window.location.hostname ? '' : host;
    } catch {
      return '';
    }
  })();

  const pages = Array.isArray(existing.pages) ? existing.pages.slice(-4) : [];
  if (pages[pages.length - 1] !== pathname) {
    pages.push(pathname);
  }

  const updated = {
    vid,
    landing: existing.landing || pathname,
    referrer: existing.referrer || referrerHost || 'direct',
    utm_source: utms.utm_source || existing.utm_source || '',
    utm_medium: utms.utm_medium || existing.utm_medium || '',
    utm_campaign: utms.utm_campaign || existing.utm_campaign || '',
    pages: pages.slice(-5),
    first_seen: existing.first_seen || new Date().toISOString(),
  };

  writeCookie(COOKIE_ATTR_NAME, encodeURIComponent(JSON.stringify(updated)));
  return updated;
}

export function buildLeadSourceSummary() {
  if (typeof window === 'undefined') return null;
  const consent = getCookieConsent();
  if (!consent?.analytics) return null;
  const attr = parseAttribution(readCookie(COOKIE_ATTR_NAME));
  if (!attr) return null;
  const parts = [];
  if (attr.utm_source) {
    parts.push(`utm=${attr.utm_source}${attr.utm_medium ? `/${attr.utm_medium}` : ''}${attr.utm_campaign ? ` (${attr.utm_campaign})` : ''}`);
  }
  if (attr.referrer) parts.push(`ref=${attr.referrer}`);
  if (attr.landing) parts.push(`landing=${attr.landing}`);
  if (Array.isArray(attr.pages) && attr.pages.length > 0) {
    parts.push(`journey=${attr.pages.join(' -> ')}`);
  }
  return parts.join(' | ') || null;
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  const consent = getCookieConsent();
  if (!consent?.analytics) return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

export function trackPageView(pathname = '/') {
  if (typeof window === 'undefined') return;
  const consent = getCookieConsent();
  if (!consent?.analytics) return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: pathname,
      page_location: window.location.href,
      page_title: typeof document !== 'undefined' ? document.title : '',
    });
  }
}

export function initConsentGatedAnalytics(measurementId) {
  if (!measurementId || typeof document === 'undefined' || typeof window === 'undefined') return;
  const consent = getCookieConsent();
  if (!consent?.analytics) return;
  if (document.querySelector(`script[data-ga-id="${measurementId}"]`)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  script.dataset.gaId = measurementId;
  document.head.appendChild(script);
}
