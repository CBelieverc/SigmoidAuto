from typing import List
from fastapi import APIRouter, Depends
from app.dependencies import get_team_service
from app.schemas.common import APIResponse
from app.schemas.team import TeamMember
from app.services.team_service import TeamService

router = APIRouter(tags=["Team"])


@router.get(
    "/team",
    response_model=APIResponse[List[TeamMember]],
    summary="List all team members",
)
def list_team(
    service: TeamService = Depends(get_team_service),
) -> APIResponse[List[TeamMember]]:
    data = service.list_members()
    return APIResponse(data=data)
