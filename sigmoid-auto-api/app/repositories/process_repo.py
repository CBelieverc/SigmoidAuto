from typing import List
from app.repositories.base import JsonBaseRepository
from app.schemas.process import ProcessStep


class ProcessRepository(JsonBaseRepository):
    _data_file = "../data/process.json"

    def get_all(self) -> List[ProcessStep]:
        raw = self._load()
        return [ProcessStep(**item) for item in raw]
