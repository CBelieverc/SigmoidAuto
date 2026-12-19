export const COOKIE_CONSENT_NAME = 'sigmoid_cookie_consent';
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
  if (typeof document !== 'undefined') {
    const encoded = serializeCookieConsent(normalized);
    const secure = typeof window !== 'undefined' && window.location?.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${COOKIE_CONSENT_NAME}=${encoded}; Path=/; Max-Age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_NAME, encodeURIComponent(JSON.stringify(normalized)));
    } catch {
      // Ignore storage quota / privacy mode errors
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
