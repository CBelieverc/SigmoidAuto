import logging
from datetime import datetime, timezone
from app.repositories.newsletter_repo import NewsletterRepository
from app.schemas.newsletter import NewsletterSubscription

logger = logging.getLogger(__name__)


class NewsletterService:
    def __init__(self, repo: NewsletterRepository) -> None:
        self._repo = repo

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
        logger.info("New newsletter subscriber | email=%s", normalized_email)
        return False
