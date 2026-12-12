from typing import Any, Dict
from app.config import settings
from app.repositories.base import JsonBaseRepository
from app.repositories.submission_store import append_jsonl
from app.schemas.contact import ContactInfo


class ContactRepository(JsonBaseRepository):
    _data_file = "../data/contact.json"

    def get(self) -> ContactInfo:
        raw = self._load()
        return ContactInfo(**raw)

    def save_submission(self, record: Dict[str, Any]) -> None:
        append_jsonl(settings.submissions_dir / "contact_submissions.jsonl", record)
