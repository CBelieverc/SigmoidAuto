from typing import List, Optional, Tuple
from fastapi import APIRouter, Depends, HTTPException, Request, status
from pydantic import ValidationError
from starlette.datastructures import UploadFile
from app.dependencies import get_career_service
from app.schemas.career import ApplicationResponse, Job, JobApplication
from app.schemas.common import APIResponse
from app.services.career_service import CareerService

router = APIRouter(tags=["Careers"])


async def _parse_application_request(
    request: Request,
) -> Tuple[JobApplication, Optional[str], Optional[bytes]]:
    """Support both multipart/form-data (with resume upload) and JSON payloads."""
    content_type = request.headers.get("content-type", "").lower()
    resume_filename: Optional[str] = None
    resume_bytes: Optional[bytes] = None

    if "multipart/form-data" in content_type:
        form = await request.form()
        try:
            payload = {
                "name": form.get("name", ""),
                "email": form.get("email", ""),
                "role": form.get("role", ""),
                "message": form.get("message", ""),
                "portfolio": form.get("portfolio") or None,
                "linkedin": form.get("linkedin") or None,
                "experience": form.get("experience") or None,
            }
            upload = form.get("resume")
            if isinstance(upload, UploadFile) and upload.filename:
                resume_filename = upload.filename
                resume_bytes = await upload.read()
        finally:
            await form.close()
    else:
        try:
            payload = await request.json()
        except Exception as exc:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid request body.",
            ) from exc

    try:
        application = JobApplication.model_validate(payload)
    except ValidationError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail={
                "success": False,
                "message": "; ".join(err.get("msg", "Invalid value") for err in exc.errors()),
                "errors": exc.errors(),
            },
        ) from exc

    return application, resume_filename, resume_bytes


@router.get(
    "/careers/jobs",
    response_model=APIResponse[List[Job]],
    summary="List all active job openings",
)
def list_jobs(
    service: CareerService = Depends(get_career_service),
) -> APIResponse[List[Job]]:
    data = service.list_active_jobs()
    return APIResponse(data=data)


@router.post(
    "/careers/apply",
    response_model=APIResponse[ApplicationResponse],
    status_code=status.HTTP_201_CREATED,
    summary="Submit a job application",
)
async def apply(
    request: Request,
    service: CareerService = Depends(get_career_service),
) -> APIResponse[ApplicationResponse]:
    body, resume_filename, resume_bytes = await _parse_application_request(request)
    service.submit_application(
        body,
        resume_filename=resume_filename,
        resume_bytes=resume_bytes,
    )
    return APIResponse(
        data=ApplicationResponse(
            message=(
                f"Application received for '{body.role}'. "
                "Our team will review it and reach out within 5 business days."
            )
        )
    )
