import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { I18nContext } from './i18nContextObject';
import {
  LANG_STORAGE_KEY,
  LANG_TO_ROUTE_SLUG,
  LANGUAGE_MAP,
  SUPPORTED_LANGUAGES,
  detectLanguage,
  normalizeLangCode,
  resolveRegionPath,
} from '../i18n/config';
import { EN_UI } from '../i18n/en';
import { loadLocalePack, mergeDeep } from '../i18n/loadLocale';
import { fetchEdgeCountryCode } from '../hooks/useRegionCurrency';
import { CURRENCIES, CURRENCY_CHANGE_EVENT, CURRENCY_STORAGE_KEY } from '../utils/currency';

function getSavedLang() {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(LANG_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

function getBrowserLocales() {
  if (typeof navigator === 'undefined') return [];
  return navigator.languages?.length ? navigator.languages : [navigator.language];
}

export function I18nProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const { regionSlug, routeConfig, restPath } = useMemo(
    () => resolveRegionPath(location.pathname),
    [location.pathname],
  );

  const [manualLang, setManualLang] = useState(() => getSavedLang());
  const [edgeCountry, setEdgeCountry] = useState('');
  const [localePack, setLocalePack] = useState(null);

  // Determine active language cleanly
  const lang = useMemo(
    () =>
      detectLanguage({
        pathname: location.pathname,
        search: location.search,
        savedLang: manualLang,
        countryCode: edgeCountry,
        locales: getBrowserLocales(),
      }),
    [location.pathname, location.search, manualLang, edgeCountry],
  );

  // Fetch Cloudflare edge country code if no explicit route/query/saved preference
  useEffect(() => {
    if (routeConfig?.lang || manualLang) return;
    let queryLang = null;
    try {
      queryLang = normalizeLangCode(new URLSearchParams(location.search).get('lang'));
    } catch {
      queryLang = null;
    }
    if (queryLang) return;

    let cancelled = false;
    fetchEdgeCountryCode().then((code) => {
      if (!cancelled && code) setEdgeCountry(code);
    });
    return () => {
      cancelled = true;
    };
  }, [routeConfig, manualLang, location.search]);

  // Sync regional currency when entering a region-specific route like /sa, /ae, /uk, /de
  useEffect(() => {
    if (!routeConfig?.currency || !CURRENCIES[routeConfig.currency]) return;
    let hasQueryCurrency = false;
    try {
      const q = new URLSearchParams(location.search).get('currency')?.toUpperCase();
      hasQueryCurrency = Boolean(q && CURRENCIES[q]);
    } catch {
      hasQueryCurrency = false;
    }
    if (hasQueryCurrency) return;

    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, routeConfig.currency);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new CustomEvent(CURRENCY_CHANGE_EVENT, { detail: routeConfig.currency }));
  }, [routeConfig, location.search]);

  // Load locale chunk when lang changes
  useEffect(() => {
    let cancelled = false;
    if (lang === 'en') {
      setLocalePack(null);
      return;
    }
    loadLocalePack(lang)
      .then((pack) => {
        if (!cancelled) setLocalePack(pack);
      })
      .catch(() => {
        if (!cancelled) setLocalePack(null);
      });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  // Apply <html lang="..." dir="ltr|rtl">
  const localeMeta = LANGUAGE_MAP[lang] || LANGUAGE_MAP.en;
  const dir = localeMeta.dir;
  const isRtl = dir === 'rtl';

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLanguage = useCallback(
    (nextCode) => {
      const normalized = normalizeLangCode(nextCode);
      if (!normalized) return;
      setManualLang(normalized);
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, normalized);
      } catch {
        // Ignore storage errors
      }
      if (regionSlug) {
        const mappedSlug = LANG_TO_ROUTE_SLUG[normalized] || normalized;
        const targetPrefix = normalized === 'en' ? '' : `/${mappedSlug}`;
        const nextUrl = `${targetPrefix}${restPath === '/' ? '' : restPath}` || '/';
        navigate(nextUrl + location.hash);
      }
    },
    [regionSlug, restPath, navigate, location.hash],
  );

  const ui = useMemo(() => {
    if (lang === 'en' || !localePack?.ui) return EN_UI;
    return mergeDeep(EN_UI, localePack.ui);
  }, [lang, localePack]);

  const localizeArray = useCallback(
    (sectionKey, fallbackArray) => {
      if (!Array.isArray(fallbackArray)) return fallbackArray;
      const overrides = lang !== 'en' ? localePack?.data?.[sectionKey] : null;
      if (!Array.isArray(overrides)) return fallbackArray;
      return fallbackArray.map((item, idx) => {
        const ov = overrides[idx];
        return ov ? { ...item, ...ov } : item;
      });
    },
    [lang, localePack],
  );

  const localizeObject = useCallback(
    (sectionKey, fallbackObj) => {
      if (!fallbackObj || typeof fallbackObj !== 'object') return fallbackObj;
      const ov = lang !== 'en' ? localePack?.data?.[sectionKey] : null;
      if (!ov || typeof ov !== 'object') return fallbackObj;
      const merged = { ...fallbackObj, ...ov };
      if (Array.isArray(fallbackObj.values) && Array.isArray(ov.values)) {
        merged.values = fallbackObj.values.map((v, i) => (ov.values[i] ? { ...v, ...ov.values[i] } : v));
      }
      return merged;
    },
    [lang, localePack],
  );

  const localizeBlog = useCallback(
    (post) => {
      if (!post || typeof post !== 'object') return post;
      const ov = lang !== 'en' ? localePack?.data?.blogs?.[post.slug] : null;
      if (!ov) return post;
      return {
        ...post,
        tag: ov.tag || post.tag,
        title: ov.title || post.title,
        excerpt: ov.excerpt || post.excerpt,
        readTime: ov.readTime || post.readTime,
      };
    },
    [lang, localePack],
  );

  const localizeBlogs = useCallback(
    (posts) => (Array.isArray(posts) ? posts.map(localizeBlog) : posts),
    [localizeBlog],
  );

  const routePrefix = regionSlug ? `/${regionSlug}` : '';

  const value = useMemo(
    () => ({
      lang,
      dir,
      isRtl,
      localeMeta,
      regionSlug,
      routeConfig,
      routePrefix,
      restPath,
      supportedLanguages: SUPPORTED_LANGUAGES,
      ui,
      localizeArray,
      localizeObject,
      localizeBlog,
      localizeBlogs,
      setLanguage,
    }),
    [
      lang,
      dir,
      isRtl,
      localeMeta,
      regionSlug,
      routeConfig,
      routePrefix,
      restPath,
      ui,
      localizeArray,
      localizeObject,
      localizeBlog,
      localizeBlogs,
      setLanguage,
    ],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
