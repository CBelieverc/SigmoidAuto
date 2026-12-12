from typing import List, Optional
from app.repositories.blog_repo import BlogRepository
from app.schemas.blog import BlogPost, BlogPostSummary


class BlogService:
    def __init__(self, repo: BlogRepository) -> None:
        self._repo = repo

    def list_posts(self) -> List[BlogPostSummary]:
        return self._repo.get_all()

    def get_post(self, slug: str) -> Optional[BlogPost]:
        return self._repo.get_by_slug(slug)
