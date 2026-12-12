from typing import List
from fastapi import APIRouter, Depends
from app.dependencies import get_portfolio_service
from app.schemas.common import APIResponse
from app.schemas.portfolio import PortfolioItem
from app.services.portfolio_service import PortfolioService

router = APIRouter(tags=["Portfolio"])


@router.get(
    "/portfolio",
    response_model=APIResponse[List[PortfolioItem]],
    summary="List all portfolio items",
)
def list_portfolio(
    service: PortfolioService = Depends(get_portfolio_service),
) -> APIResponse[List[PortfolioItem]]:
    data = service.list_items()
    return APIResponse(data=data)
