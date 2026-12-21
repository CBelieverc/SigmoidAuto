import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { api } from '../src/api/client.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(__dirname, '..');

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

test('api.submitContact surfaces friendly timeout error when request aborts', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (_url, options) =>
    new Promise((_resolve, reject) => {
      options.signal.addEventListener('abort', () => {
        const err = new Error('Aborted');
        err.name = 'AbortError';
        reject(err);
      });
    });

  try {
    await assert.rejects(
      () => api.submitContact({ name: 'Ada', email: 'ada@example.com', message: 'Hi' }, { timeoutMs: 10 }),
      /hello@sigmoidauto\.com/,
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('api.getServices aborts on slow origin so hooks can use fallbackData', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (_url, options) =>
    new Promise((_resolve, reject) => {
      options.signal.addEventListener('abort', () => {
        const err = new Error('Aborted');
        err.name = 'AbortError';
        reject(err);
      });
    });

  try {
    await assert.rejects(
      () => api.getServices({ timeoutMs: 10 }),
      /hello@sigmoidauto\.com/,
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('SEO assets (robots.txt, sitemap.xml, index.html) cover all public routes and blog slugs', () => {
  const robots = fs.readFileSync(path.join(frontendRoot, 'public', 'robots.txt'), 'utf-8');
  assert.match(robots, /Sitemap:\s*https:\/\/sigmoidauto\.com\/sitemap\.xml/);

  const sitemap = fs.readFileSync(path.join(frontendRoot, 'public', 'sitemap.xml'), 'utf-8');
  const blogPosts = JSON.parse(
    fs.readFileSync(path.resolve(frontendRoot, '..', 'sigmoid-auto-api', 'app', 'data', 'blog.json'), 'utf-8')
  );
  for (const route of ['/', '/blog', '/careers', '/privacy', '/terms']) {
    assert.ok(sitemap.includes(`https://sigmoidauto.com${route}</loc>`), `Missing ${route} in sitemap`);
  }
  for (const post of blogPosts) {
    assert.ok(sitemap.includes(`https://sigmoidauto.com/blog/${post.slug}</loc>`), `Missing slug ${post.slug}`);
  }

  const indexHtml = fs.readFileSync(path.join(frontendRoot, 'index.html'), 'utf-8');
  assert.match(indexHtml, /rel="canonical"\s+href="https:\/\/sigmoidauto\.com\/"/);
  assert.match(indexHtml, /property="og:image"\s+content="https:\/\/sigmoidauto\.com\/og-image\.png"/);
  assert.match(indexHtml, /application\/ld\+json/);
});
