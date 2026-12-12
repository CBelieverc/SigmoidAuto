from typing import Any, Dict, List
from app.config import settings
from app.repositories.submission_store import append_jsonl, read_jsonl


class NewsletterRepository:
    def list_subscribers(self) -> List[Dict[str, Any]]:
        return read_jsonl(settings.submissions_dir / "newsletter_subscribers.jsonl")

    def is_subscribed(self, email: str) -> bool:
        target = email.strip().lower()
        return any(
            str(entry.get("email", "")).strip().lower() == target
            for entry in self.list_subscribers()
        )

    def save_subscriber(self, record: Dict[str, Any]) -> None:
        append_jsonl(settings.submissions_dir / "newsletter_subscribers.jsonl", record)
