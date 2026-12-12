from typing import List
from pydantic import BaseModel


class Service(BaseModel):
    id: int
    icon: str
    title: str
    description: str
    tags: List[str]
    gradient: str
