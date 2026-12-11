"""Tests for image upload validation and inference responses."""
from io import BytesIO

from fastapi.testclient import TestClient
from PIL import Image

from app.api.routes import analysis
from app.main import app

client = TestClient(app)


def make_png() -> bytes:
    buffer = BytesIO()
    Image.new("RGB", (12, 8), color="blue").save(buffer, format="PNG")
    return buffer.getvalue()


def test_analysis_rejects_non_image_content_type() -> None:
    response = client.post(
        "/api/v1/analysis/image",
        files={"file": ("notes.txt", b"hello", "text/plain")},
    )
    assert response.status_code == 415


def test_analysis_rejects_invalid_image_bytes() -> None:
    response = client.post(
        "/api/v1/analysis/image",
        files={"file": ("broken.png", b"not-an-image", "image/png")},
    )
    assert response.status_code == 422


def test_analysis_returns_model_detections(monkeypatch) -> None:
    expected = {
        "status": "completed",
        "model": "test.pt",
        "image_width": 12,
        "image_height": 8,
        "detection_count": 1,
        "detections": [
            {
                "class_id": 0,
                "class_name": "person",
                "confidence": 0.97,
                "bbox_xyxy": [1.0, 2.0, 8.0, 7.0],
            }
        ],
        "coordinate_note": "pixel coordinates",
        "safety_note": "verify",
    }
    monkeypatch.setattr(analysis, "analyze_image", lambda _: expected)
    response = client.post(
        "/api/v1/analysis/image",
        files={"file": ("scene.png", make_png(), "image/png")},
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["detection_count"] == 1
    assert payload["detections"][0]["class_name"] == "person"
    assert payload["file_name"] == "scene.png"


def test_analysis_reports_missing_model_as_service_unavailable(monkeypatch) -> None:
    def missing_model(_: bytes):
        raise analysis.ModelUnavailableError("Model weights are not configured.")

    monkeypatch.setattr(analysis, "analyze_image", missing_model)
    response = client.post(
        "/api/v1/analysis/image",
        files={"file": ("scene.png", make_png(), "image/png")},
    )
    assert response.status_code == 503
    assert "weights" in response.json()["detail"].lower()
