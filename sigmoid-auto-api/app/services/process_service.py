from typing import List
from app.repositories.process_repo import ProcessRepository
from app.schemas.process import ProcessStep


class ProcessService:
    def __init__(self, repo: ProcessRepository) -> None:
        self._repo = repo

    def list_steps(self) -> List[ProcessStep]:
        return self._repo.get_all()
