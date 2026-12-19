import logging
from datetime import datetime, timezone
from typing import Optional
from app.repositories.newsletter_repo import NewsletterRepository
from app.schemas.newsletter import NewsletterSubscription
from app.services.email_service import EmailService

logger = logging.getLogger(__name__)


class NewsletterService:
    def __init__(
        self,
        repo: NewsletterRepository,
        email_service: Optional[EmailService] = None,
    ) -> None:
        self._repo = repo
        self._email_service = email_service or EmailService()

    def subscribe(self, subscription: NewsletterSubscription) -> bool:
        """Store a new newsletter subscriber; returns True if already subscribed."""
        normalized_email = str(subscription.email).strip().lower()
        if self._repo.is_subscribed(normalized_email):
            return True

        self._repo.save_subscriber(
            {
                "email": normalized_email,
                "subscribed_at": datetime.now(timezone.utc).isoformat(),
            }
        )
        self._email_service.send_notification(
            subject="[Sigmoid Auto] New Newsletter Subscriber",
            body_text=f"Subscriber Email: {normalized_email}\n",
            reply_to=normalized_email,
        )
        logger.info("New newsletter subscriber | email=%s", normalized_email)
        return False
