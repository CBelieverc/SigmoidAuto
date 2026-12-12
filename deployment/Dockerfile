# ── Stage 1: Build React frontend ────────────────────────────────────────────
FROM node:20-alpine AS frontend-build

WORKDIR /build/frontend

COPY sigmoid-auto/package*.json ./
RUN npm ci

COPY sigmoid-auto/ ./
# API calls from the browser go to the same host — nginx proxies /api/v1/* internally
RUN VITE_API_URL=/api/v1 npm run build


# ── Stage 2: Final image ──────────────────────────────────────────────────────
FROM python:3.11-slim

# System deps: nginx + supervisor
RUN apt-get update && apt-get install -y --no-install-recommends \
    nginx \
    supervisor \
  && rm -rf /var/lib/apt/lists/*

# ── FastAPI backend ───────────────────────────────────────────────────────────
WORKDIR /app/api

COPY sigmoid-auto-api/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

COPY sigmoid-auto-api/ ./

# ── React frontend (pre-built static files) ───────────────────────────────────
COPY --from=frontend-build /build/frontend/dist /app/frontend/dist

# ── nginx config ─────────────────────────────────────────────────────────────
COPY deployment/nginx.conf /etc/nginx/nginx.conf

# ── supervisor config ─────────────────────────────────────────────────────────
COPY deployment/supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# Same-origin proxy via nginx on :81 does not require wildcard CORS
ENV CORS_ALLOW_ALL=false

EXPOSE 81

CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
