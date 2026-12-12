from typing import List
from app.repositories.portfolio_repo import PortfolioRepository
from app.schemas.portfolio import PortfolioItem


class PortfolioService:
    def __init__(self, repo: PortfolioRepository) -> None:
        self._repo = repo

    def list_items(self) -> List[PortfolioItem]:
        return self._repo.get_all()
