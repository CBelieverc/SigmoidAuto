const BASE_URL = import.meta.env?.VITE_API_URL ?? 'http://localhost:8000/api/v1';
const READ_TIMEOUT_MS = 5000;
const REQUEST_TIMEOUT_MS = 20000;
const TIMEOUT_FALLBACK_MESSAGE =
  'The server took too long to respond. Please try again, or reach us directly at hello@sigmoidauto.com or WhatsApp +91 86182 68008.';

async function parseErrorMessage(res, path) {
  try {
    const body = await res.json();
    if (typeof body?.message === 'string' && body.message) return body.message;
    if (typeof body?.detail === 'string' && body.detail) return body.detail;
    if (typeof body?.detail?.message === 'string' && body.detail.message) return body.detail.message;
  } catch {
    // ignore non-JSON error responses
  }
  return `API error ${res.status}: ${path}`;
}

async function request(path, timeoutMs = READ_TIMEOUT_MS) {
  const res = await fetchWithTimeout(`${BASE_URL}${path}`, {}, timeoutMs);
  if (!res.ok) throw new Error(await parseErrorMessage(res, path));
  const json = await res.json();
  return json.data;
}

async function fetchWithTimeout(url, options, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error(TIMEOUT_FALLBACK_MESSAGE);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function post(path, body, timeoutMs = REQUEST_TIMEOUT_MS) {
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const options = {
    method: 'POST',
    headers: isFormData ? undefined : { 'Content-Type': 'application/json' },
    body: isFormData ? body : JSON.stringify(body),
  };

  // Prefer same-origin Cloudflare Pages Functions in deployed browser sessions for zero cold-start latency.
  const canTryEdge =
    !isFormData &&
    typeof window !== 'undefined' &&
    window.location?.hostname &&
    !['localhost', '127.0.0.1'].includes(window.location.hostname) &&
    (path === '/contact/submit' || path === '/newsletter/subscribe');

  if (canTryEdge) {
    try {
      const edgeRes = await fetchWithTimeout(`/api/v1${path}`, options, timeoutMs);
      if (edgeRes.ok) return edgeRes.json();
      if (edgeRes.status !== 404 && edgeRes.status !== 503) {
        throw new Error(await parseErrorMessage(edgeRes, path));
      }
    } catch (err) {
      if (err?.message === TIMEOUT_FALLBACK_MESSAGE) throw err;
      // Fall back to Render backend if edge function is unavailable or unconfigured.
    }
  }

  const res = await fetchWithTimeout(`${BASE_URL}${path}`, options, timeoutMs);
  if (!res.ok) throw new Error(await parseErrorMessage(res, path));
  return res.json();
}

export const api = {
  getServices:         (opts) => request('/services', opts?.timeoutMs),
  getTestimonials:     () => request('/testimonials'),
  getTeam:             () => request('/team'),
  getBlogs:            () => request('/blog'),
  getBlog:             (slug) => request(`/blog/${slug}`),
  getContact:          () => request('/contact'),
  getJobs:             () => request('/careers/jobs'),
  getPortfolio:        () => request('/portfolio'),
  getStats:            () => request('/stats'),
  getProcess:          () => request('/process'),
  getAbout:            () => request('/about'),
  submitContact:       (body, opts) => post('/contact/submit', body, opts?.timeoutMs),
  submitApplication:   (body, opts) => post('/careers/apply', body, opts?.timeoutMs),
  subscribeNewsletter: (body, opts) => post('/newsletter/subscribe', body, opts?.timeoutMs),
};
