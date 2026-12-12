from typing import Optional
from pydantic import BaseModel, EmailStr, field_validator


class ContactSocial(BaseModel):
    linkedin: str
    twitter: str
    github: str
    instagram: str


class ContactInfo(BaseModel):
    email: str
    phone: str
    address: str
    social: ContactSocial
    support_email: str
    careers_email: str


class ContactFormSubmission(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = None
    service: Optional[str] = None
    budget: Optional[str] = None
    message: str

    @field_validator("name", "message")
    @classmethod
    def must_not_be_blank(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field must not be empty.")
        return cleaned


class ContactFormResponse(BaseModel):
    message: str
