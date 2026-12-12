from typing import List
from fastapi import APIRouter, Depends
from app.dependencies import get_stats_service
from app.schemas.common import APIResponse
from app.schemas.stats import StatItem
from app.services.stats_service import StatsService

router = APIRouter(tags=["Stats"])


@router.get(
    "/stats",
    response_model=APIResponse[List[StatItem]],
    summary="List all stats",
)
def list_stats(
    service: StatsService = Depends(get_stats_service),
) -> APIResponse[List[StatItem]]:
    data = service.list_stats()
    return APIResponse(data=data)
