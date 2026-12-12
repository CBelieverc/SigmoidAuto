from typing import List
from app.repositories.testimonial_repo import TestimonialRepository
from app.schemas.testimonial import Testimonial


class TestimonialService:
    def __init__(self, repo: TestimonialRepository) -> None:
        self._repo = repo

    def list_testimonials(self) -> List[Testimonial]:
        return self._repo.get_all()
