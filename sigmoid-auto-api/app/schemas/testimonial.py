from pydantic import BaseModel


class Testimonial(BaseModel):
    id: int
    name: str
    role: str
    quote: str
    avatar: str
    rating: int
