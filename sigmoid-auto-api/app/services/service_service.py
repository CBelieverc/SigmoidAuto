from typing import List
from app.repositories.service_repo import ServiceRepository
from app.schemas.service import Service


class ServiceService:
    def __init__(self, repo: ServiceRepository) -> None:
        self._repo = repo

    def list_services(self) -> List[Service]:
        return self._repo.get_all()
