import logging
import uvicorn
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import HTTPException

from app.config import settings
from app.routers import services, testimonials, team, blog, contact, careers, stats, process, about, portfolio, newsletter

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="REST API backend for the Sigmoid Auto company website.",
    docs_url="/docs",
    redoc_url="/redoc",
)

# ---------------------------------------------------------------------------
# CORS
# ---------------------------------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if settings.cors_allow_all else settings.cors_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Exception handlers
# ---------------------------------------------------------------------------


@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException) -> JSONResponse:
    # If the router raised with a dict detail (our 404 pattern) use it directly.
    if isinstance(exc.detail, dict):
        return JSONResponse(status_code=exc.status_code, content=exc.detail)
    return JSONResponse(
        status_code=exc.status_code,
        content={"success": False, "message": exc.detail},
    )


# ---------------------------------------------------------------------------
# Routers
# ---------------------------------------------------------------------------

app.include_router(services.router, prefix="/api/v1")
app.include_router(testimonials.router, prefix="/api/v1")
app.include_router(team.router, prefix="/api/v1")
app.include_router(blog.router, prefix="/api/v1")
app.include_router(contact.router, prefix="/api/v1")
app.include_router(careers.router, prefix="/api/v1")
app.include_router(stats.router, prefix="/api/v1")
app.include_router(process.router, prefix="/api/v1")
app.include_router(about.router, prefix="/api/v1")
app.include_router(portfolio.router, prefix="/api/v1")
app.include_router(newsletter.router, prefix="/api/v1")

# ---------------------------------------------------------------------------
# Health check
# ---------------------------------------------------------------------------


@app.get("/health", tags=["Health"], summary="Service health check")
def health_check():
    return {"success": True, "data": {"status": "ok", "version": settings.app_version}}


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
