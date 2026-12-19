import logging
from datetime import datetime, timezone
from pathlib import Path
from typing import List, Optional
from fastapi import HTTPException, status
from app.config import settings
from app.repositories.career_repo import CareerRepository
from app.schemas.career import Job, JobApplication
from app.services.email_service import EmailService

logger = logging.getLogger(__name__)

ALLOWED_RESUME_EXTENSIONS = {".pdf", ".doc", ".docx"}


class CareerService:
    def __init__(
        self,
        repo: CareerRepository,
        email_service: Optional[EmailService] = None,
    ) -> None:
        self._repo = repo
        self._email_service = email_service or EmailService()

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
        attachment = (
            (resume_filename, resume_bytes)
            if saved_resume_path and resume_filename and resume_bytes
            else None
        )
        self._email_service.send_notification(
            subject=f"[Sigmoid Auto] Job Application: {application.role} — {application.name}",
            body_text=(
                f"Role: {application.role}\n"
                f"Name: {application.name}\n"
                f"Email: {application.email}\n"
                f"Experience: {application.experience or 'N/A'}\n"
                f"LinkedIn: {application.linkedin or 'N/A'}\n"
                f"Portfolio: {application.portfolio or 'N/A'}\n"
                f"Resume: {resume_filename if saved_resume_path else 'Not attached'}\n\n"
                f"Message:\n{application.message}\n"
            ),
            reply_to=str(application.email),
            attachment=attachment,
        )
        logger.info(
            "New job application | name=%s email=%s role=%s has_resume=%s",
            application.name,
            application.email,
            application.role,
            bool(saved_resume_path),
        )
