"""Environment-backed settings for ORBITRA RESCUE backend."""
from functools import lru_cache

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables or .env file."""

    app_name: str = Field(default="ORBITRA RESCUE")
    app_env: str = Field(default="development")
    app_version: str = Field(default="0.2.1")

    backend_host: str = Field(default="127.0.0.1")
    backend_port: int = Field(default=8000)
    allowed_origins: str = Field(
        default="http://localhost:5173,http://127.0.0.1:5173"
    )
    max_upload_size_mb: int = Field(default=50, gt=0, le=200)

    database_url: str = Field(default="sqlite:///./data/orbitra_rescue.db")
    model_weights_dir: str = Field(default="./weights")
    model_filename: str = Field(default="best.pt")
    datasets_dir: str = Field(default="../datasets")

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origins(self) -> list[str]:
        """Parse comma-separated CORS origins into a clean list."""
        return [
            origin.strip()
            for origin in self.allowed_origins.split(",")
            if origin.strip()
        ]


@lru_cache
def get_settings() -> Settings:
    """Return a cached Settings instance."""
    return Settings()
