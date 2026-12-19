import { useEffect, useState } from 'react';
import {
  CURRENCIES,
  CURRENCY_CHANGE_EVENT,
  CURRENCY_STORAGE_KEY,
  getInitialCurrencyCode,
} from '../utils/currency';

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
    return () => window.removeEventListener(CURRENCY_CHANGE_EVENT, onCurrencyChange);
  }, []);

  const setCurrencyCode = (nextCode) => {
    if (!CURRENCIES[nextCode]) return;
    setCurrencyCodeState(nextCode);
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, nextCode);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new CustomEvent(CURRENCY_CHANGE_EVENT, { detail: nextCode }));
  };

  return {
    currency: CURRENCIES[currencyCode] || CURRENCIES.USD,
    currencyCode: CURRENCIES[currencyCode] ? currencyCode : 'USD',
    setCurrencyCode,
    currencyOptions: Object.values(CURRENCIES),
  };
}
