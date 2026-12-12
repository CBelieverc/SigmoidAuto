from app.repositories.about_repo import AboutRepository
from app.schemas.about import AboutContent


class AboutService:
    def __init__(self, repo: AboutRepository) -> None:
        self._repo = repo

    def get_about(self) -> AboutContent:
        return self._repo.get()
