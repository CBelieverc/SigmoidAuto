import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COUNTRY_TO_LANG,
  LANG_TO_ROUTE_SLUG,
  REGION_ROUTES,
  SUPPORTED_LANGUAGES,
  detectLanguage,
  normalizeLangCode,
  resolveRegionPath,
} from '../src/i18n/config.js';
import { EN_UI } from '../src/i18n/en.js';
import { loadLocalePack, mergeDeep } from '../src/i18n/loadLocale.js';

test('resolveRegionPath parses region routes and keeps /uk separate from /ua', () => {
  assert.deepEqual(resolveRegionPath('/'), { regionSlug: null, routeConfig: null, restPath: '/' });
  assert.deepEqual(resolveRegionPath('/blog/my-post'), {
    regionSlug: null,
    routeConfig: null,
    restPath: '/blog/my-post',
  });

  const uk = resolveRegionPath('/uk');
  assert.equal(uk.routeConfig.lang, 'en');
  assert.equal(uk.routeConfig.currency, 'GBP');

  const ua = resolveRegionPath('/ua');
  assert.equal(ua.routeConfig.lang, 'uk');
  assert.equal(LANG_TO_ROUTE_SLUG.uk, 'ua');

  const saBlog = resolveRegionPath('/sa/blog');
  assert.equal(saBlog.regionSlug, 'sa');
  assert.equal(saBlog.routeConfig.lang, 'ar');
  assert.equal(saBlog.routeConfig.currency, 'AED');
  assert.equal(saBlog.restPath, '/blog');
});

test('detectLanguage follows route, query, saved preference, browser locale, and IP country', () => {
  assert.equal(detectLanguage({ pathname: '/fr', countryCode: 'JP', locales: ['de-DE'] }), 'fr');
  assert.equal(detectLanguage({ pathname: '/il', countryCode: 'US' }), 'he');
  assert.equal(detectLanguage({ pathname: '/th', countryCode: 'US' }), 'th');
  assert.equal(detectLanguage({ pathname: '/ua', countryCode: 'US' }), 'uk');
  assert.equal(detectLanguage({ pathname: '/', search: '?lang=ja', countryCode: 'US' }), 'ja');
  assert.equal(detectLanguage({ pathname: '/', savedLang: 'es', countryCode: 'DE' }), 'es');
  assert.equal(detectLanguage({ pathname: '/', locales: ['ko-KR'], countryCode: 'US' }), 'ko');
  assert.equal(detectLanguage({ pathname: '/', locales: ['en-US'], countryCode: 'SA' }), 'ar');
  assert.equal(detectLanguage({ pathname: '/', locales: ['en-US'], countryCode: 'IL' }), 'he');
  assert.equal(detectLanguage({ pathname: '/', locales: ['en-US'], countryCode: 'TH' }), 'th');
  assert.equal(detectLanguage({ pathname: '/', locales: ['en-US'], countryCode: 'VN' }), 'vi');
  assert.equal(detectLanguage({ pathname: '/', locales: ['en-US'], countryCode: 'SE' }), 'sv');
  assert.equal(detectLanguage({ pathname: '/', locales: ['en-US'], countryCode: 'UA' }), 'uk');
  assert.equal(detectLanguage({ pathname: '/', locales: ['en-US'], countryCode: 'AE' }), 'en');
  assert.equal(detectLanguage({ pathname: '/', locales: ['en-US'], countryCode: 'US' }), 'en');
  assert.equal(detectLanguage({ pathname: '/', locales: ['en-US', 'es'], countryCode: 'US' }), 'en');
  assert.equal(detectLanguage({ pathname: '/', locales: ['en-IN', 'hi-IN'], countryCode: 'IN' }), 'en');
  assert.equal(detectLanguage({ pathname: '/', locales: ['hi-IN', 'en-IN'], countryCode: 'IN' }), 'en');
  assert.equal(detectLanguage({ pathname: '/hi', countryCode: 'IN' }), 'hi');
  assert.equal(normalizeLangCode('nb-NO'), 'no');
  assert.equal(normalizeLangCode('iw-IL'), 'he');
});

test('all country mappings and region routes reference valid supported languages', () => {
  const valid = new Set(SUPPORTED_LANGUAGES.map((l) => l.code));
  for (const lang of Object.values(COUNTRY_TO_LANG)) {
    assert.ok(valid.has(lang), `Unsupported country lang ${lang}`);
  }
  for (const cfg of Object.values(REGION_ROUTES)) {
    assert.ok(valid.has(cfg.lang), `Unsupported route lang ${cfg.lang}`);
  }
});

test('all 27 non-English locale packs load cleanly with complete UI and data overrides', async () => {
  const nonEn = SUPPORTED_LANGUAGES.filter((l) => l.code !== 'en');
  assert.equal(nonEn.length, 27);

  for (const { code } of nonEn) {
    const pack = await loadLocalePack(code);
    assert.ok(pack, `Missing locale pack for ${code}`);
    const mergedUi = mergeDeep(EN_UI, pack.ui);
    assert.ok(mergedUi.hero.titlePrefix, `${code} missing hero.titlePrefix`);
    assert.ok(mergedUi.sprints.mvp.title, `${code} missing sprints.mvp.title`);
    assert.equal(mergedUi.hero.capabilities.length, 4, `${code} capabilities length`);
    assert.equal(mergedUi.sprints.mvp.deliverables.length, 4, `${code} mvp deliverables`);
    assert.equal(mergedUi.sprints.audit.deliverables.length, 4, `${code} audit deliverables`);

    assert.equal(pack.data.stats.length, 3, `${code} stats length`);
    assert.equal(pack.data.services.length, 6, `${code} services length`);
    assert.equal(pack.data.portfolio.length, 6, `${code} portfolio length`);
    assert.equal(pack.data.about.values.length, 4, `${code} about.values length`);
    assert.equal(pack.data.process.length, 4, `${code} process length`);
    assert.equal(pack.data.testimonials.length, 3, `${code} testimonials length`);
    assert.equal(pack.data.team.length, 3, `${code} team length`);
    assert.ok(pack.data.blogs && typeof pack.data.blogs === 'object', `${code} blogs object`);
    assert.equal(Object.keys(pack.data.blogs).length, 7, `${code} blogs length`);
    for (const [slug, post] of Object.entries(pack.data.blogs)) {
      assert.ok(post.tag && post.readTime && post.title && post.excerpt, `${code} blog ${slug} fields`);
    }
  }
});
