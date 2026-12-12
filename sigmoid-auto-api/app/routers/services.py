from typing import List
from fastapi import APIRouter, Depends
from app.dependencies import get_service_service
from app.schemas.common import APIResponse
from app.schemas.service import Service
from app.services.service_service import ServiceService

router = APIRouter(tags=["Services"])


@router.get(
    "/services",
    response_model=APIResponse[List[Service]],
    summary="List all services",
)
def list_services(
    service: ServiceService = Depends(get_service_service),
) -> APIResponse[List[Service]]:
    data = service.list_services()
    return APIResponse(data=data)
