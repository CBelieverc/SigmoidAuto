from pydantic import BaseModel


class StatItem(BaseModel):
    value: int
    suffix: str
    label: str
