"""Tests for safe resolution of externally stored model weights."""
from pathlib import Path

from app.ai_models.registry import ModelRegistry


def test_registry_resolves_model_inside_weights_directory(tmp_path: Path) -> None:
    weights = tmp_path / "weights"
    weights.mkdir()
    (weights / "best.pt").write_bytes(b"test-weights")

    registry = ModelRegistry(str(weights))

    assert registry.resolve_weight_path("best.pt") == (weights / "best.pt").resolve()
    assert registry.is_weight_available("best.pt") is True


def test_registry_reduces_filename_to_basename(tmp_path: Path) -> None:
    weights = tmp_path / "weights"
    weights.mkdir()
    (weights / "best.pt").write_bytes(b"test-weights")

    registry = ModelRegistry(str(weights))

    assert registry.resolve_weight_path("../best.pt") == (weights / "best.pt").resolve()
