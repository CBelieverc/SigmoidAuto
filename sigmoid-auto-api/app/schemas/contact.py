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
    whatsapp: Optional[str] = None
    cal_url: Optional[str] = None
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
    inquiry_type: Optional[str] = None
    preferred_date: Optional[str] = None
    preferred_time: Optional[str] = None
    message: str
    lead_source: Optional[str] = None
    region_context: Optional[str] = None

    @field_validator("name", "message")
    @classmethod
    def must_not_be_blank(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field must not be empty.")
        return cleaned


class ContactFormResponse(BaseModel):
    message: str
