import test from 'node:test';
import assert from 'node:assert/strict';
import { api } from '../src/api/client.js';

test('api.submitContact sends JSON including service and budget', async () => {
  let captured;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    captured = { url, options };
    return new Response(JSON.stringify({ success: true, data: { message: 'ok' } }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  try {
    const res = await api.submitContact({
      name: 'Ada',
      email: 'ada@example.com',
      service: 'AI Implementation',
      budget: '15-50',
      message: 'Need help',
    });
    assert.equal(res.success, true);
    assert.equal(captured.options.headers['Content-Type'], 'application/json');
    const body = JSON.parse(captured.options.body);
    assert.equal(body.service, 'AI Implementation');
    assert.equal(body.budget, '15-50');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('api.submitApplication omits Content-Type for FormData and surfaces API error messages', async () => {
  let captured;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    captured = { url, options };
    return new Response(JSON.stringify({ success: false, message: 'Resume too large' }), {
      status: 413,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  try {
    const fd = new FormData();
    fd.append('name', 'Ada');
    await assert.rejects(() => api.submitApplication(fd), { message: 'Resume too large' });
    assert.equal(captured.options.headers, undefined);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('api.subscribeNewsletter posts to /newsletter/subscribe', async () => {
  let captured;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    captured = { url, options };
    return new Response(
      JSON.stringify({ success: true, data: { message: 'Subscribed', already_subscribed: false } }),
      { status: 201, headers: { 'Content-Type': 'application/json' } },
    );
  };

  try {
    const res = await api.subscribeNewsletter({ email: 'reader@example.com' });
    assert.ok(captured.url.endsWith('/newsletter/subscribe'));
    assert.equal(res.data.already_subscribed, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
