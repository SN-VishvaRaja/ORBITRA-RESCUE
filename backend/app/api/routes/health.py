"""Health check endpoint for verifying backend availability."""

from datetime import datetime, timezone
from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.core.config import Settings, get_settings

router = APIRouter(prefix="/health", tags=["health"])


class HealthResponse(BaseModel):
    """Structured response for the backend health check."""

    status: str
    service: str
    environment: str
    version: str
    timestamp: str


@router.get("", response_model=HealthResponse, summary="Backend health check")
def get_health(settings: Settings = Depends(get_settings)) -> HealthResponse:
    """Return service status and metadata."""
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        environment=settings.app_env,
        version=settings.app_version,
        timestamp=datetime.now(timezone.utc).isoformat(),
    )
