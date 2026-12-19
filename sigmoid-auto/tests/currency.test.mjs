import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CURRENCIES,
  detectCurrencyCode,
  parseCloudflareTraceCountry,
} from '../src/utils/currency.js';

test('detectCurrencyCode prioritizes Cloudflare IP countryCode over timezone', () => {
  assert.equal(detectCurrencyCode({ countryCode: 'US', timeZone: 'Asia/Kolkata' }), 'USD');
  assert.equal(detectCurrencyCode({ countryCode: 'AE', timeZone: 'Asia/Kolkata' }), 'AED');
  assert.equal(detectCurrencyCode({ countryCode: 'IN', timeZone: 'America/New_York' }), 'INR');
  assert.equal(detectCurrencyCode({ countryCode: 'GB', timeZone: 'America/New_York' }), 'GBP');
  assert.equal(detectCurrencyCode({ countryCode: 'DE', timeZone: 'America/New_York' }), 'EUR');
  assert.equal(detectCurrencyCode({ countryCode: 'SG', timeZone: 'Asia/Kolkata' }), 'SGD');
  assert.equal(detectCurrencyCode({ countryCode: 'AU', timeZone: 'America/New_York' }), 'AUD');
  assert.equal(detectCurrencyCode({ countryCode: 'CA', timeZone: 'America/New_York' }), 'CAD');
});

test('parseCloudflareTraceCountry extracts loc country code cleanly', () => {
  assert.equal(parseCloudflareTraceCountry('fl=1184f29\nip=1.2.3.4\nloc=AE\ntls=TLSv1.3\n'), 'AE');
  assert.equal(parseCloudflareTraceCountry('loc=US\n'), 'US');
  assert.equal(parseCloudflareTraceCountry('<!doctype html>'), '');
});

test('detectCurrencyCode maps regional timezones to local currencies', () => {
  assert.equal(detectCurrencyCode({ timeZone: 'Asia/Kolkata' }), 'INR');
  assert.equal(detectCurrencyCode({ timeZone: 'Asia/Calcutta' }), 'INR');
  assert.equal(detectCurrencyCode({ timeZone: 'Europe/London' }), 'GBP');
  assert.equal(detectCurrencyCode({ timeZone: 'Europe/Berlin' }), 'EUR');
  assert.equal(detectCurrencyCode({ timeZone: 'Europe/Dublin' }), 'EUR');
  assert.equal(detectCurrencyCode({ timeZone: 'Asia/Dubai' }), 'AED');
  assert.equal(detectCurrencyCode({ timeZone: 'Asia/Singapore' }), 'SGD');
  assert.equal(detectCurrencyCode({ timeZone: 'Australia/Sydney' }), 'AUD');
  assert.equal(detectCurrencyCode({ timeZone: 'Pacific/Auckland' }), 'AUD');
  assert.equal(detectCurrencyCode({ timeZone: 'America/Toronto' }), 'CAD');
  assert.equal(detectCurrencyCode({ timeZone: 'America/New_York' }), 'USD');
});

test('detectCurrencyCode falls back to locale and defaults to USD', () => {
  assert.equal(detectCurrencyCode({ timeZone: '', locales: ['en-IN'] }), 'INR');
  assert.equal(detectCurrencyCode({ timeZone: '', locales: ['en-GB'] }), 'GBP');
  assert.equal(detectCurrencyCode({ timeZone: '', locales: ['de-DE'] }), 'EUR');
  assert.equal(detectCurrencyCode({ timeZone: '', locales: ['en-AU'] }), 'AUD');
  assert.equal(detectCurrencyCode({ timeZone: '', locales: ['en-CA'] }), 'CAD');
  assert.equal(detectCurrencyCode({ timeZone: '', locales: ['en-US'] }), 'USD');
  assert.equal(detectCurrencyCode({}), 'USD');
});

test('all currencies define sprint prices and budget tiers', () => {
  for (const [code, entry] of Object.entries(CURRENCIES)) {
    assert.equal(entry.code, code);
    assert.ok(entry.sprintMvpPrice);
    assert.ok(entry.sprintAuditPrice);
    assert.equal(entry.budgets.length, 4);
  }
});
