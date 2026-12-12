import logging
from datetime import datetime, timezone
from app.repositories.contact_repo import ContactRepository
from app.schemas.contact import ContactFormSubmission, ContactInfo

logger = logging.getLogger(__name__)


class ContactService:
    def __init__(self, repo: ContactRepository) -> None:
        self._repo = repo

    def get_contact_info(self) -> ContactInfo:
        return self._repo.get()

    def submit_contact_form(self, submission: ContactFormSubmission) -> None:
        """Persist and log the contact form submission."""
        record = {
            **submission.model_dump(),
            "submitted_at": datetime.now(timezone.utc).isoformat(),
        }
        self._repo.save_submission(record)
        logger.info(
            "New contact form submission | name=%s email=%s company=%s service=%s budget=%s",
            submission.name,
            submission.email,
            submission.company or "N/A",
            submission.service or "N/A",
            submission.budget or "N/A",
        )
