from pydantic import BaseModel


class ProcessStep(BaseModel):
    step: str
    title: str
    description: str
    icon: str
