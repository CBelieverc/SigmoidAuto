import { useCallback, useEffect, useState } from 'react';
import {
  CURRENCIES,
  CURRENCY_CHANGE_EVENT,
  CURRENCY_STORAGE_KEY,
  detectCurrencyCode,
  getInitialCurrencyCode,
  hasManualCurrencyOverride,
  parseCloudflareTraceCountry,
} from '../utils/currency';

let cachedGeoCountryPromise = null;

export function fetchEdgeCountryCode() {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') {
    return Promise.resolve('');
  }
  if (!cachedGeoCountryPromise) {
    cachedGeoCountryPromise = fetch('/cdn-cgi/trace', { cache: 'no-store' })
      .then((res) => (res.ok ? res.text() : ''))
      .then((text) => parseCloudflareTraceCountry(text))
      .catch(() => '');
  }
  return cachedGeoCountryPromise;
}

export function useRegionCurrency() {
  const [currencyCode, setCurrencyCodeState] = useState(getInitialCurrencyCode);

  useEffect(() => {
    const onCurrencyChange = (event) => {
      const next = event?.detail;
      if (next && CURRENCIES[next]) {
        setCurrencyCodeState(next);
      }
    };
    window.addEventListener(CURRENCY_CHANGE_EVENT, onCurrencyChange);

    let cancelled = false;
    if (!hasManualCurrencyOverride()) {
      fetchEdgeCountryCode().then((countryCode) => {
        if (cancelled || !countryCode || hasManualCurrencyOverride()) return;
        const detected = detectCurrencyCode({ countryCode });
        setCurrencyCodeState(detected);
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener(CURRENCY_CHANGE_EVENT, onCurrencyChange);
    };
  }, []);

  const setCurrencyCode = useCallback((nextCode) => {
    if (!CURRENCIES[nextCode]) return;
    setCurrencyCodeState(nextCode);
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, nextCode);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new CustomEvent(CURRENCY_CHANGE_EVENT, { detail: nextCode }));
  }, []);

  return {
    currency: CURRENCIES[currencyCode] || CURRENCIES.USD,
    currencyCode: CURRENCIES[currencyCode] ? currencyCode : 'USD',
    setCurrencyCode,
    currencyOptions: Object.values(CURRENCIES),
  };
}
