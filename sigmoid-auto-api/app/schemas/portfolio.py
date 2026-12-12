from typing import List, Optional
from pydantic import BaseModel


class PortfolioItem(BaseModel):
    id: int
    tag: str
    title: str
    description: str
    metrics: List[str]
    tech: List[str]
    gradient: str
    image: Optional[str] = None
