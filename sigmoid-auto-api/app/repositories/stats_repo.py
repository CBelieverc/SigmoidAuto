from typing import List
from app.repositories.base import JsonBaseRepository
from app.schemas.stats import StatItem


class StatsRepository(JsonBaseRepository):
    _data_file = "../data/stats.json"

    def get_all(self) -> List[StatItem]:
        raw = self._load()
        return [StatItem(**item) for item in raw]
