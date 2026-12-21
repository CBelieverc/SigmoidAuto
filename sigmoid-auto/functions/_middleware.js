/* global HTMLRewriter */
import { BLOG_SEO, REGION_SEO } from './_seoMeta.js';

const SITE_URL = 'https://sigmoidauto.com';
const DEFAULT_META = {
  title: 'Sigmoid Auto | Custom Software & Applied AI Engineering',
  description:
    'Sigmoid Auto — Custom software, web and mobile apps, cloud engineering, and practical AI solutions built around your business.',
  image: `${SITE_URL}/og-image.png`,
  type: 'website',
  lang: 'en',
};

const STATIC_ROUTE_META = {
  '/blog': {
    title: 'Blog | Sigmoid Auto — Software Engineering & Practical AI Insights',
    description:
      'Practical guides, engineering deep dives, and case studies on custom software, cloud architecture, and applied AI from Sigmoid Auto.',
  },
  '/careers': {
    title: 'Careers | Sigmoid Auto — Join Our Engineering Team',
    description:
      'Explore open engineering, AI, and product roles at Sigmoid Auto. Build custom software and practical AI systems with global impact.',
  },
  '/privacy': {
    title: 'Privacy Policy | Sigmoid Auto',
    description: 'Privacy policy and cookie usage details for Sigmoid Auto Private Limited.',
  },
  '/terms': {
    title: 'Terms of Service | Sigmoid Auto',
    description: 'Terms of service for Sigmoid Auto Private Limited.',
  },
};

function resolveMetaForPath(pathname) {
  const clean = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const parts = clean.split('/').filter(Boolean);

  let regionSlug = null;
  let restPath = clean || '/';
  if (parts.length > 0 && REGION_SEO[parts[0]]) {
    regionSlug = parts[0];
    const rest = parts.slice(1).join('/');
    restPath = rest ? `/${rest}` : '/';
  }

  const canonical = `${SITE_URL}${clean === '/' ? '/' : clean}`;
  const lang = regionSlug ? REGION_SEO[regionSlug].lang : DEFAULT_META.lang;

  if (restPath.startsWith('/blog/')) {
    const slug = restPath.slice('/blog/'.length);
    const post = BLOG_SEO[slug];
    if (post) {
      return {
        ...DEFAULT_META,
        ...post,
        type: 'article',
        canonical,
        lang,
      };
    }
  }

  const staticOverride = STATIC_ROUTE_META[restPath];
  if (staticOverride) {
    return {
      ...DEFAULT_META,
      ...staticOverride,
      canonical,
      lang,
    };
  }

  return {
    ...DEFAULT_META,
    canonical,
    lang,
  };
}

export async function onRequest(context) {
  const { request, next } = context;
  const response = await next();

  if (request.method !== 'GET') return response;
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) return response;

  const url = new URL(request.url);
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/assets/')) {
    return response;
  }

  const meta = resolveMetaForPath(url.pathname);

  return new HTMLRewriter()
    .on('html', {
      element(el) {
        el.setAttribute('lang', meta.lang);
      },
    })
    .on('title', {
      element(el) {
        el.setInnerContent(meta.title);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute('href', meta.canonical);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('meta[property="og:type"]', {
      element(el) {
        el.setAttribute('content', meta.type);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute('content', meta.canonical);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute('content', meta.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('meta[property="og:image"]', {
      element(el) {
        el.setAttribute('content', meta.image);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute('content', meta.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute('content', meta.image);
      },
    })
    .transform(response);
}
