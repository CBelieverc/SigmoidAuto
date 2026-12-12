from typing import Dict
from pydantic import BaseModel


class TeamMemberSocial(BaseModel):
    linkedin: str
    twitter: str
    github: str


class TeamMember(BaseModel):
    id: int
    name: str
    role: str
    bio: str
    avatar: str
    gradient: str
    social: TeamMemberSocial
