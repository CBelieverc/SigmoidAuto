import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COOKIE_CONSENT_NAME,
  DEFAULT_CONSENT,
  parseCookieConsent,
  serializeCookieConsent,
} from '../src/utils/cookies.js';

test('cookie consent serialization and parsing round-trips cleanly', () => {
  assert.equal(COOKIE_CONSENT_NAME, 'sigmoid_cookie_consent');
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
