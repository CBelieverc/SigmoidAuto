import { useEffect } from 'react';
import { REGION_ROUTES } from '../../i18n/config';
import { useI18n } from '../../hooks/useI18n';

const SITE_URL = 'https://sigmoidauto.com';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;
const DEFAULT_TITLE = 'Sigmoid Auto | Custom Software & Applied AI Engineering';
const DEFAULT_DESCRIPTION =
  'Sigmoid Auto — Custom software, web and mobile apps, cloud engineering, and practical AI solutions built around your business.';

function setMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function syncHreflangLinks(baseRestPath) {
  document.head.querySelectorAll('link[data-seo-hreflang="true"]').forEach((node) => node.remove());

  const suffix = baseRestPath === '/' ? '' : baseRestPath;
  const entries = [
    { hreflang: 'x-default', href: `${SITE_URL}${baseRestPath === '/' ? '/' : baseRestPath}` },
    ...Object.entries(REGION_ROUTES).map(([slug, cfg]) => ({
      hreflang: cfg.hreflang,
      href: `${SITE_URL}/${slug}${suffix}`,
    })),
  ];

  const seen = new Set();
  for (const item of entries) {
    if (seen.has(item.hreflang)) continue;
    seen.add(item.hreflang);
    const link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', item.hreflang);
    link.setAttribute('href', item.href);
    link.setAttribute('data-seo-hreflang', 'true');
    document.head.appendChild(link);
  }
}

export default function SEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  type = 'website',
  image = DEFAULT_IMAGE,
  jsonLd = null,
}) {
  const { routePrefix } = useI18n();

  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const fullPath = `${routePrefix}${cleanPath === '/' && routePrefix ? '' : cleanPath}` || '/';
    const canonicalUrl = `${SITE_URL}${fullPath}`;

    document.title = title;
    setCanonical(canonicalUrl);
    syncHreflangLinks(cleanPath);

    setMeta('name', 'description', description);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);

    if (jsonLd) {
      let script = document.head.querySelector('script[data-seo-jsonld="true"]');
      if (!script) {
        script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        script.setAttribute('data-seo-jsonld', 'true');
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(jsonLd);
    }
  }, [title, description, path, routePrefix, type, image, jsonLd]);

  return null;
}
