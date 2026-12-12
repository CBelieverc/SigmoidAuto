from pathlib import Path
from typing import Annotated, Any, List
from pydantic import field_validator
from pydantic_settings import BaseSettings, NoDecode


class Settings(BaseSettings):
    app_name: str = "Sigmoid Auto API"
    app_version: str = "1.0.0"
    debug: bool = False
    cors_origins: Annotated[List[str], NoDecode] = [
        "http://localhost",
        "http://localhost:80",
        "http://127.0.0.1",
        "http://127.0.0.1:80",
        "http://localhost:5173",
        "http://localhost:4173",
        "http://localhost:81",
        "http://127.0.0.1:81",
    ]
    cors_allow_all: bool = False
    submissions_dir: Path = Path(__file__).resolve().parent / "data" / "submissions"
    max_resume_size_bytes: int = 5 * 1024 * 1024

    @field_validator("cors_origins", mode="before")
    @classmethod
    def parse_cors_origins(cls, value: Any) -> List[str]:
        if isinstance(value, str):
            stripped = value.strip()
            if stripped.startswith("["):
                import json
                return json.loads(stripped)
            return [origin.strip() for origin in stripped.split(",") if origin.strip()]
        return value

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()
