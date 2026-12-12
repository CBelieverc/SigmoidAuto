from typing import List, Optional
from app.repositories.base import JsonBaseRepository
from app.schemas.blog import BlogPost, BlogPostSummary


class BlogRepository(JsonBaseRepository):
    _data_file = "../data/blog.json"

    def get_all(self) -> List[BlogPostSummary]:
        raw = self._load()
        summaries = []
        for item in raw:
            summaries.append(
                BlogPostSummary(
                    id=item["id"],
                    slug=item["slug"],
                    tag=item["tag"],
                    date=item["date"],
                    readTime=item["readTime"],
                    author=item["author"],
                    title=item["title"],
                    excerpt=item["excerpt"],
                    cardImage=item["cardImage"],
                )
            )
        return summaries

    def get_by_slug(self, slug: str) -> Optional[BlogPost]:
        raw = self._load()
        for item in raw:
            if item["slug"] == slug:
                return BlogPost(**item)
        return None
