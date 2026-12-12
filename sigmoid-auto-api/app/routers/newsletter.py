from fastapi import APIRouter, Depends, status
from app.dependencies import get_newsletter_service
from app.schemas.common import APIResponse
from app.schemas.newsletter import NewsletterResponse, NewsletterSubscription
from app.services.newsletter_service import NewsletterService

router = APIRouter(tags=["Newsletter"])


@router.post(
    "/newsletter/subscribe",
    response_model=APIResponse[NewsletterResponse],
    status_code=status.HTTP_201_CREATED,
    summary="Subscribe to the newsletter",
)
def subscribe_newsletter(
    body: NewsletterSubscription,
    service: NewsletterService = Depends(get_newsletter_service),
) -> APIResponse[NewsletterResponse]:
    already_subscribed = service.subscribe(body)
    message = (
        "You're already subscribed to our newsletter."
        if already_subscribed
        else "Thanks for subscribing! We'll keep you updated."
    )
    return APIResponse(
        data=NewsletterResponse(
            message=message,
            already_subscribed=already_subscribed,
        )
    )
