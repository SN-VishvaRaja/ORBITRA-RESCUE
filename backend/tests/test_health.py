"""Tests for the ORBITRA RESCUE health check endpoint."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint_returns_ok() -> None:
    """GET /api/v1/health should return HTTP 200 and expected metadata."""
    response = client.get("/api/v1/health")

    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "ORBITRA RESCUE"
    assert "version" in payload
    assert "timestamp" in payload
