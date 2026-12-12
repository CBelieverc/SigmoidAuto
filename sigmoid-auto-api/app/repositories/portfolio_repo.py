from typing import List
from app.repositories.base import JsonBaseRepository
from app.schemas.portfolio import PortfolioItem


class PortfolioRepository(JsonBaseRepository):
    _data_file = "../data/portfolio.json"

    def get_all(self) -> List[PortfolioItem]:
        raw = self._load()
        return [PortfolioItem(**item) for item in raw]
