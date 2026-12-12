import logging
from datetime import datetime, timezone
from pathlib import Path
from typing import List, Optional
from fastapi import HTTPException, status
from app.config import settings
from app.repositories.career_repo import CareerRepository
from app.schemas.career import Job, JobApplication

logger = logging.getLogger(__name__)

ALLOWED_RESUME_EXTENSIONS = {".pdf", ".doc", ".docx"}


class CareerService:
    def __init__(self, repo: CareerRepository) -> None:
        self._repo = repo

    def list_active_jobs(self) -> List[Job]:
        return self._repo.get_active()

    def submit_application(
        self,
        application: JobApplication,
        resume_filename: Optional[str] = None,
        resume_bytes: Optional[bytes] = None,
    ) -> None:
        """Validate optional resume upload, persist the application, and log it."""
        saved_resume_path: Optional[str] = None
        if resume_filename and resume_bytes is not None:
            ext = Path(resume_filename).suffix.lower()
            if ext not in ALLOWED_RESUME_EXTENSIONS:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Resume must be a PDF, DOC, or DOCX file.",
                )
            if len(resume_bytes) > settings.max_resume_size_bytes:
                raise HTTPException(
                    status_code=status.HTTP_413_CONTENT_TOO_LARGE,
                    detail="Resume file size must not exceed 5 MB.",
                )
            if len(resume_bytes) > 0:
                saved_resume_path = self._repo.save_resume(resume_filename, resume_bytes)

        record = {
            **application.model_dump(),
            "resume_filename": resume_filename if saved_resume_path else None,
            "resume_path": saved_resume_path,
            "submitted_at": datetime.now(timezone.utc).isoformat(),
        }
        self._repo.save_application(record)
        logger.info(
            "New job application | name=%s email=%s role=%s has_resume=%s",
            application.name,
            application.email,
            application.role,
            bool(saved_resume_path),
        )
