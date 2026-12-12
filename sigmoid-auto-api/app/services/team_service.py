from typing import List
from app.repositories.team_repo import TeamRepository
from app.schemas.team import TeamMember


class TeamService:
    def __init__(self, repo: TeamRepository) -> None:
        self._repo = repo

    def list_members(self) -> List[TeamMember]:
        return self._repo.get_all()
