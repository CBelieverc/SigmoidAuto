from typing import List
from app.repositories.base import JsonBaseRepository
from app.schemas.service import Service


class ServiceRepository(JsonBaseRepository):
    _data_file = "../data/services.json"

    def get_all(self) -> List[Service]:
        raw = self._load()
        return [Service(**item) for item in raw]
