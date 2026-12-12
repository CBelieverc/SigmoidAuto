from typing import Any, Dict, List
from app.config import settings
from app.repositories.base import JsonBaseRepository
from app.repositories.submission_store import append_jsonl, save_upload
from app.schemas.career import Job


class CareerRepository(JsonBaseRepository):
    _data_file = "../data/careers.json"

    def get_all(self) -> List[Job]:
        raw = self._load()
        return [Job(**item) for item in raw]

    def get_active(self) -> List[Job]:
        return [job for job in self.get_all() if job.is_active]

    def save_resume(self, filename: str, content: bytes) -> str:
        return save_upload(settings.submissions_dir / "resumes", filename, content)

    def save_application(self, record: Dict[str, Any]) -> None:
        append_jsonl(settings.submissions_dir / "career_applications.jsonl", record)
