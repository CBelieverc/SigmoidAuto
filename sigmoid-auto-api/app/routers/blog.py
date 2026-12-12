from typing import List
from fastapi import APIRouter, Depends, HTTPException
from app.dependencies import get_blog_service
from app.schemas.blog import BlogPost, BlogPostSummary
from app.schemas.common import APIResponse
from app.services.blog_service import BlogService

router = APIRouter(tags=["Blog"])


@router.get(
    "/blog",
    response_model=APIResponse[List[BlogPostSummary]],
    summary="List all blog posts (summaries)",
)
def list_posts(
    service: BlogService = Depends(get_blog_service),
) -> APIResponse[List[BlogPostSummary]]:
    data = service.list_posts()
    return APIResponse(data=data)


@router.get(
    "/blog/{slug}",
    response_model=APIResponse[BlogPost],
    summary="Get a single blog post by slug",
    responses={404: {"description": "Post not found"}},
)
def get_post(
    slug: str,
    service: BlogService = Depends(get_blog_service),
) -> APIResponse[BlogPost]:
    post = service.get_post(slug)
    if post is None:
        raise HTTPException(
            status_code=404,
            detail={"success": False, "message": f"Blog post '{slug}' not found."},
        )
    return APIResponse(data=post)
