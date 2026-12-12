from typing import List
from app.repositories.base import JsonBaseRepository
from app.schemas.team import TeamMember


class TeamRepository(JsonBaseRepository):
    _data_file = "../data/team.json"

    def get_all(self) -> List[TeamMember]:
        raw = self._load()
        return [TeamMember(**item) for item in raw]
