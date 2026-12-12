from typing import Any, Dict, List, Optional
from pydantic import BaseModel


class BlogAuthor(BaseModel):
    name: str
    role: str
    avatar: str


class ContentBlock(BaseModel):
    type: str
    text: Optional[str] = None
    src: Optional[str] = None
    caption: Optional[str] = None


class BlogPostSummary(BaseModel):
    """Returned in list endpoints — no full content array."""
    id: int
    slug: str
    tag: str
    date: str
    readTime: str
    author: BlogAuthor
    title: str
    excerpt: str
    cardImage: str


class BlogPost(BlogPostSummary):
    """Full post including cover image and content blocks."""
    coverImage: str
    content: List[ContentBlock]
