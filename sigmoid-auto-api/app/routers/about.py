from fastapi import APIRouter, Depends
from app.dependencies import get_about_service
from app.schemas.common import APIResponse
from app.schemas.about import AboutContent
from app.services.about_service import AboutService

router = APIRouter(tags=["About"])


@router.get(
    "/about",
    response_model=APIResponse[AboutContent],
    summary="Get about content",
)
def get_about(
    service: AboutService = Depends(get_about_service),
) -> APIResponse[AboutContent]:
    data = service.get_about()
    return APIResponse(data=data)
