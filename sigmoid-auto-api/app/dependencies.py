from functools import lru_cache
from app.repositories.service_repo import ServiceRepository
from app.repositories.testimonial_repo import TestimonialRepository
from app.repositories.team_repo import TeamRepository
from app.repositories.blog_repo import BlogRepository
from app.repositories.contact_repo import ContactRepository
from app.repositories.career_repo import CareerRepository
from app.repositories.stats_repo import StatsRepository
from app.repositories.process_repo import ProcessRepository
from app.repositories.about_repo import AboutRepository
from app.repositories.portfolio_repo import PortfolioRepository
from app.repositories.newsletter_repo import NewsletterRepository
from app.services.service_service import ServiceService
from app.services.testimonial_service import TestimonialService
from app.services.team_service import TeamService
from app.services.blog_service import BlogService
from app.services.contact_service import ContactService
from app.services.career_service import CareerService
from app.services.stats_service import StatsService
from app.services.process_service import ProcessService
from app.services.about_service import AboutService
from app.services.portfolio_service import PortfolioService
from app.services.newsletter_service import NewsletterService
from app.services.email_service import EmailService


# ---------------------------------------------------------------------------
# Repository singletons
# ---------------------------------------------------------------------------

@lru_cache(maxsize=1)
def get_service_repository() -> ServiceRepository:
    return ServiceRepository()


@lru_cache(maxsize=1)
def get_testimonial_repository() -> TestimonialRepository:
    return TestimonialRepository()


@lru_cache(maxsize=1)
def get_team_repository() -> TeamRepository:
    return TeamRepository()


@lru_cache(maxsize=1)
def get_blog_repository() -> BlogRepository:
    return BlogRepository()


@lru_cache(maxsize=1)
def get_contact_repository() -> ContactRepository:
    return ContactRepository()


@lru_cache(maxsize=1)
def get_career_repository() -> CareerRepository:
    return CareerRepository()


# ---------------------------------------------------------------------------
# Service singletons (each wraps a repo)
# ---------------------------------------------------------------------------

def get_service_service() -> ServiceService:
    return ServiceService(repo=get_service_repository())


def get_testimonial_service() -> TestimonialService:
    return TestimonialService(repo=get_testimonial_repository())


def get_team_service() -> TeamService:
    return TeamService(repo=get_team_repository())


def get_blog_service() -> BlogService:
    return BlogService(repo=get_blog_repository())


@lru_cache(maxsize=1)
def get_email_service() -> EmailService:
    return EmailService()


def get_contact_service() -> ContactService:
    return ContactService(
        repo=get_contact_repository(),
        email_service=get_email_service(),
    )


def get_career_service() -> CareerService:
    return CareerService(
        repo=get_career_repository(),
        email_service=get_email_service(),
    )


@lru_cache(maxsize=1)
def get_stats_repository() -> StatsRepository:
    return StatsRepository()


@lru_cache(maxsize=1)
def get_process_repository() -> ProcessRepository:
    return ProcessRepository()


@lru_cache(maxsize=1)
def get_about_repository() -> AboutRepository:
    return AboutRepository()


def get_stats_service() -> StatsService:
    return StatsService(repo=get_stats_repository())


def get_process_service() -> ProcessService:
    return ProcessService(repo=get_process_repository())


def get_about_service() -> AboutService:
    return AboutService(repo=get_about_repository())


@lru_cache(maxsize=1)
def get_portfolio_repository() -> PortfolioRepository:
    return PortfolioRepository()


def get_portfolio_service() -> PortfolioService:
    return PortfolioService(repo=get_portfolio_repository())


@lru_cache(maxsize=1)
def get_newsletter_repository() -> NewsletterRepository:
    return NewsletterRepository()


def get_newsletter_service() -> NewsletterService:
    return NewsletterService(
        repo=get_newsletter_repository(),
        email_service=get_email_service(),
    )
