from typing import List
from app.repositories.base import JsonBaseRepository
from app.schemas.testimonial import Testimonial


class TestimonialRepository(JsonBaseRepository):
    _data_file = "../data/testimonials.json"

    def get_all(self) -> List[Testimonial]:
        raw = self._load()
        return [Testimonial(**item) for item in raw]
