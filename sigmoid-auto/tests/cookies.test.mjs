import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COOKIE_ATTR_NAME,
  COOKIE_CONSENT_NAME,
  COOKIE_VID_NAME,
  DEFAULT_CONSENT,
  extractUtmParams,
  parseAttribution,
  parseCookieConsent,
  serializeCookieConsent,
} from '../src/utils/cookies.js';

test('cookie consent serialization and parsing round-trips cleanly', () => {
  assert.equal(COOKIE_CONSENT_NAME, 'sigmoid_cookie_consent');
  assert.equal(COOKIE_VID_NAME, 'sigmoid_vid');
  assert.equal(COOKIE_ATTR_NAME, 'sigmoid_attribution');
  assert.equal(DEFAULT_CONSENT.necessary, true);
  assert.equal(DEFAULT_CONSENT.analytics, false);

  const encoded = serializeCookieConsent({ necessary: false, analytics: true, updatedAt: '2026-12-19T00:00:00.000Z' });
  const decoded = parseCookieConsent(encoded);
  assert.deepEqual(decoded, {
    necessary: true,
    analytics: true,
    updatedAt: '2026-12-19T00:00:00.000Z',
  });

  assert.equal(parseCookieConsent('invalid-json'), null);
  assert.equal(parseCookieConsent(''), null);
});

test('extractUtmParams and parseAttribution parse referral metadata safely', () => {
  const utms = extractUtmParams('?utm_source=linkedin&utm_medium=dm&utm_campaign=healthcare_q4');
  assert.deepEqual(utms, {
    utm_source: 'linkedin',
    utm_medium: 'dm',
    utm_campaign: 'healthcare_q4',
  });

  const attr = encodeURIComponent(JSON.stringify({ landing: '/uk', referrer: 'linkedin.com', pages: ['/uk', '/uk/blog'] }));
  assert.deepEqual(parseAttribution(attr), {
    landing: '/uk',
    referrer: 'linkedin.com',
    pages: ['/uk', '/uk/blog'],
  });
  assert.equal(parseAttribution('bad'), null);
});
