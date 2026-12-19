const LOCALE_LOADERS = {
  ar: () => import('./locales/ar.js'),
  he: () => import('./locales/he.js'),
  es: () => import('./locales/es.js'),
  fr: () => import('./locales/fr.js'),
  de: () => import('./locales/de.js'),
  pt: () => import('./locales/pt.js'),
  ja: () => import('./locales/ja.js'),
  ko: () => import('./locales/ko.js'),
  zh: () => import('./locales/zh.js'),
  hi: () => import('./locales/hi.js'),
  th: () => import('./locales/th.js'),
  vi: () => import('./locales/vi.js'),
  id: () => import('./locales/id.js'),
  ms: () => import('./locales/ms.js'),
  it: () => import('./locales/it.js'),
  nl: () => import('./locales/nl.js'),
  sv: () => import('./locales/sv.js'),
  da: () => import('./locales/da.js'),
  no: () => import('./locales/no.js'),
  fi: () => import('./locales/fi.js'),
  pl: () => import('./locales/pl.js'),
  cs: () => import('./locales/cs.js'),
  ro: () => import('./locales/ro.js'),
  el: () => import('./locales/el.js'),
  tr: () => import('./locales/tr.js'),
  ru: () => import('./locales/ru.js'),
  uk: () => import('./locales/uk.js'),
};

const packCache = {};

export async function loadLocalePack(lang) {
  if (!lang || lang === 'en') return null;
  if (packCache[lang]) return packCache[lang];
  const loader = LOCALE_LOADERS[lang];
  if (!loader) return null;
  const mod = await loader();
  const pack = mod.default || mod;
  packCache[lang] = pack;
  return pack;
}

export function mergeDeep(base, override) {
  if (!override || typeof override !== 'object') return base;
  if (Array.isArray(base)) {
    return Array.isArray(override) ? override : base;
  }
  const out = { ...base };
  for (const key of Object.keys(override)) {
    const val = override[key];
    if (val === undefined || val === null) continue;
    if (
      typeof base[key] === 'object' &&
      base[key] !== null &&
      !Array.isArray(base[key]) &&
      typeof val === 'object' &&
      !Array.isArray(val)
    ) {
      out[key] = mergeDeep(base[key], val);
    } else {
      out[key] = val;
    }
  }
  return out;
}
