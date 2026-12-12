from app.repositories.base import JsonBaseRepository
from app.schemas.about import AboutContent


class AboutRepository(JsonBaseRepository):
    _data_file = "../data/about.json"

    def get(self) -> AboutContent:
        raw = self._load()
        return AboutContent(**raw)
