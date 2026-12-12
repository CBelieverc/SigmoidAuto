const BASE_URL = import.meta.env?.VITE_API_URL ?? 'http://localhost:8000/api/v1';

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

async function request(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error(await parseErrorMessage(res, path));
  const json = await res.json();
  return json.data;
}

async function post(path, body) {
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: isFormData ? undefined : { 'Content-Type': 'application/json' },
    body: isFormData ? body : JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await parseErrorMessage(res, path));
  return res.json();
}

export const api = {
  getServices:         () => request('/services'),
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
  submitContact:       (body) => post('/contact/submit', body),
  submitApplication:   (body) => post('/careers/apply', body),
  subscribeNewsletter: (body) => post('/newsletter/subscribe', body),
};
