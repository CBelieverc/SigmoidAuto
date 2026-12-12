from typing import List
from app.repositories.stats_repo import StatsRepository
from app.schemas.stats import StatItem


class StatsService:
    def __init__(self, repo: StatsRepository) -> None:
        self._repo = repo

    def list_stats(self) -> List[StatItem]:
        return self._repo.get_all()
