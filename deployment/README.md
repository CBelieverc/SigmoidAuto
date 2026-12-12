# Sigmoid Auto — Docker Deployment

Single image that runs both the React frontend (nginx on port 81) and the FastAPI backend (uvicorn on port 8000 internally). The browser never touches port 8000 directly — nginx proxies `/api/` calls to FastAPI.

---

## Build

Run from the **repo root** (`SA/`), not from inside `deployment/`:

```bash
docker build -f deployment/Dockerfile -t sigmoid-auto .
```

## Run

```bash
docker run -d -p 81:81 --name sigmoid-auto sigmoid-auto
```

Open **http://localhost:81** in your browser.

---

---

## Transfer image to another server (no Docker Hub)

### Step 1 — Save the image to a tar file (on this machine)
```bash
docker save sigmoid-auto | gzip > sigmoid-auto.tar.gz
```

### Step 2 — Copy to the remote server
```bash
# Replace user@server-ip with your actual credentials
scp sigmoid-auto.tar.gz user@server-ip:/home/user/
```
Or use any other method — USB, rsync, sftp — it's just a file.

### Step 3 — Load and run on the remote server
```bash
# SSH into the remote server first
ssh user@server-ip

# Load the image
docker load < sigmoid-auto.tar.gz

# Run it
docker run -d -p 81:81 --name sigmoid-auto sigmoid-auto
```

Open **http://server-ip:81** in your browser.

> **Note:** Make sure port 81 is open in the server's firewall rules.

---

## Stop / Remove

```bash
docker stop sigmoid-auto
docker rm sigmoid-auto
```

## Rebuild after code changes

```bash
docker stop sigmoid-auto && docker rm sigmoid-auto
docker build -f deployment/Dockerfile -t sigmoid-auto .
docker run -d -p 81:81 --name sigmoid-auto sigmoid-auto
```

---

## How it works

```
Browser  →  nginx :81
               │
               ├─ /api/*  →  proxy → uvicorn :8000 (FastAPI)
               │
               └─ /*      →  /app/frontend/dist (React SPA)
```

- **Stage 1 (build):** Node 20 builds the React app with `VITE_API_URL=/api/v1` so all API calls are relative-path — no hardcoded host.
- **Stage 2 (runtime):** Python 3.11-slim runs FastAPI + nginx via `supervisord`.

---

## Logs

```bash
# All supervisor-managed process logs
docker exec sigmoid-auto tail -f /var/log/supervisor/fastapi.log
docker exec sigmoid-auto tail -f /var/log/supervisor/nginx.log
```
