from typing import Any, Generic, Optional, TypeVar
from pydantic import BaseModel

T = TypeVar("T")


class APIResponse(BaseModel, Generic[T]):
    success: bool = True
    data: Optional[T] = None

    model_config = {"arbitrary_types_allowed": True}


class ErrorResponse(BaseModel):
    success: bool = False
    message: str
