from typing import List
from fastapi import APIRouter, Depends
from app.dependencies import get_process_service
from app.schemas.common import APIResponse
from app.schemas.process import ProcessStep
from app.services.process_service import ProcessService

router = APIRouter(tags=["Process"])


@router.get(
    "/process",
    response_model=APIResponse[List[ProcessStep]],
    summary="List all process steps",
)
def list_steps(
    service: ProcessService = Depends(get_process_service),
) -> APIResponse[List[ProcessStep]]:
    data = service.list_steps()
    return APIResponse(data=data)
