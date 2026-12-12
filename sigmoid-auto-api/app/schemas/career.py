from typing import List, Optional
from pydantic import BaseModel, EmailStr, field_validator


class Job(BaseModel):
    id: int
    role: str
    type: str
    dept: str
    level: str
    exp: str
    desc: str
    skills: List[str]
    gradient: str
    is_active: bool
    responsibilities: List[str]
    requirements: List[str]


class JobApplication(BaseModel):
    name: str
    email: EmailStr
    role: str
    message: str
    portfolio: Optional[str] = None
    linkedin: Optional[str] = None
    experience: Optional[str] = None

    @field_validator("name", "role", "message")
    @classmethod
    def must_not_be_blank(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field must not be empty.")
        return cleaned


class ApplicationResponse(BaseModel):
    message: str
