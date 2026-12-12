from typing import List
from fastapi import APIRouter, Depends
from app.dependencies import get_testimonial_service
from app.schemas.common import APIResponse
from app.schemas.testimonial import Testimonial
from app.services.testimonial_service import TestimonialService

router = APIRouter(tags=["Testimonials"])


@router.get(
    "/testimonials",
    response_model=APIResponse[List[Testimonial]],
    summary="List all testimonials",
)
def list_testimonials(
    service: TestimonialService = Depends(get_testimonial_service),
) -> APIResponse[List[Testimonial]]:
    data = service.list_testimonials()
    return APIResponse(data=data)
