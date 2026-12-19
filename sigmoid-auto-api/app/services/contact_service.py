import logging
from datetime import datetime, timezone
from typing import Optional
from app.repositories.contact_repo import ContactRepository
from app.schemas.contact import ContactFormSubmission, ContactInfo
from app.services.email_service import EmailService

logger = logging.getLogger(__name__)


class ContactService:
    def __init__(
        self,
        repo: ContactRepository,
        email_service: Optional[EmailService] = None,
    ) -> None:
        self._repo = repo
        self._email_service = email_service or EmailService()

    def get_contact_info(self) -> ContactInfo:
        return self._repo.get()

    def submit_contact_form(self, submission: ContactFormSubmission) -> None:
        """Persist, email-notify, and log the contact form submission."""
        record = {
            **submission.model_dump(),
            "submitted_at": datetime.now(timezone.utc).isoformat(),
        }
        self._repo.save_submission(record)
        is_call = (submission.inquiry_type or "").lower() == "call"
        subject = (
            f"[Sigmoid Auto] 15-Min Call Request from {submission.name}"
            if is_call
            else f"[Sigmoid Auto] New Project Query from {submission.name}"
        )
        schedule_lines = ""
        if submission.preferred_date or submission.preferred_time:
            schedule_lines = (
                f"Preferred Date: {submission.preferred_date or 'N/A'}\n"
                f"Preferred Time: {submission.preferred_time or 'N/A'}\n"
            )
        attribution_lines = ""
        if submission.region_context:
            attribution_lines += f"Region / Currency: {submission.region_context}\n"
        if submission.lead_source:
            attribution_lines += f"Lead Source: {submission.lead_source}\n"
        self._email_service.send_notification(
            subject=subject,
            body_text=(
                f"Inquiry Type: {submission.inquiry_type or 'project'}\n"
                f"Name: {submission.name}\n"
                f"Email: {submission.email}\n"
                f"Company: {submission.company or 'N/A'}\n"
                f"Service: {submission.service or 'N/A'}\n"
                f"Budget: {submission.budget or 'N/A'}\n"
                f"{schedule_lines}"
                f"{attribution_lines}\n"
                f"Message:\n{submission.message}\n"
            ),
            reply_to=str(submission.email),
        )
        logger.info(
            "New contact form submission | name=%s email=%s company=%s service=%s budget=%s",
            submission.name,
            submission.email,
            submission.company or "N/A",
            submission.service or "N/A",
            submission.budget or "N/A",
        )
