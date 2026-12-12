from typing import List
from pydantic import BaseModel


class AboutValue(BaseModel):
    icon: str
    title: str
    description: str
    gradient: str


class AboutContent(BaseModel):
    headline: str
    subtext: str
    body: str
    values: List[AboutValue]
