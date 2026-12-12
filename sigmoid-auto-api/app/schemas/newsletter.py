from pydantic import BaseModel, EmailStr


class NewsletterSubscription(BaseModel):
    email: EmailStr


class NewsletterResponse(BaseModel):
    message: str
    already_subscribed: bool = False
