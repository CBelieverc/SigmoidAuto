from fastapi import APIRouter, Depends, status
from app.dependencies import get_contact_service
from app.schemas.common import APIResponse
from app.schemas.contact import ContactFormResponse, ContactFormSubmission, ContactInfo
from app.services.contact_service import ContactService

router = APIRouter(tags=["Contact"])


@router.get(
    "/contact",
    response_model=APIResponse[ContactInfo],
    summary="Get company contact information",
)
def get_contact_info(
    service: ContactService = Depends(get_contact_service),
) -> APIResponse[ContactInfo]:
    data = service.get_contact_info()
    return APIResponse(data=data)


@router.post(
    "/contact/submit",
    response_model=APIResponse[ContactFormResponse],
    status_code=status.HTTP_201_CREATED,
    summary="Submit a contact form enquiry",
)
def submit_contact(
    body: ContactFormSubmission,
    service: ContactService = Depends(get_contact_service),
) -> APIResponse[ContactFormResponse]:
    service.submit_contact_form(body)
    return APIResponse(
        data=ContactFormResponse(
            message="Thank you for reaching out! We'll get back to you within 1 business day."
        )
    )
