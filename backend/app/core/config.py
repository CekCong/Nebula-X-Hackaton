from functools import lru_cache
from pathlib import Path
from typing import Literal

from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Railway Track Access Scheduler"
    app_env: str = "development"
    database_url: str = "postgresql+psycopg://scheduler:replace-me@127.0.0.1:5432/scheduler"
    signup_code: SecretStr = SecretStr("defaultcode")
    jwt_secret: SecretStr = SecretStr("")
    jwt_algorithm: Literal["HS256"] = "HS256"
    access_token_expire_minutes: int = Field(default=15, ge=1, le=1440)
    solver_time_limit_seconds: int = Field(default=60, ge=1, le=300)
    validator_command: list[str] | None = None

    model_config = SettingsConfigDict(
        # Local development uses the single private .env at repository root.
        # Hosted deployments inject the same names as runtime variables.
        env_file=Path(__file__).resolve().parents[3] / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()
