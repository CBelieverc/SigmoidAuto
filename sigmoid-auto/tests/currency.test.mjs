import test from 'node:test';
import assert from 'node:assert/strict';
import { CURRENCIES, detectCurrencyCode } from '../src/utils/currency.js';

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
