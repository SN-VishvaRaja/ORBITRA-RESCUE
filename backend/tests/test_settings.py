"""Tests for bounded application settings."""
import pytest
from pydantic import ValidationError

from app.core.config import Settings


def test_upload_limit_must_be_positive() -> None:
    with pytest.raises(ValidationError):
        Settings(max_upload_size_mb=0)


def test_upload_limit_has_a_reasonable_upper_bound() -> None:
    with pytest.raises(ValidationError):
        Settings(max_upload_size_mb=201)


def test_cors_origins_are_trimmed() -> None:
    settings = Settings(allowed_origins="https://example.com, http://localhost:5173")
    assert settings.cors_origins == [
        "https://example.com",
        "http://localhost:5173",
    ]
