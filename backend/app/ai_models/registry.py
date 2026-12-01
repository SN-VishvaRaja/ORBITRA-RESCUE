"""Registry for managing external AI model weights without committing binaries."""

from pathlib import Path


class ModelRegistry:
    """Resolves and validates local paths to externally stored AI model weights."""

    def __init__(self, weights_dir: str) -> None:
        self.weights_dir = Path(weights_dir)

    def resolve_weight_path(self, filename: str) -> Path:
        """Return a safe resolved path inside the configured weights directory."""
        candidate = (self.weights_dir / Path(filename).name).resolve()
        return candidate

    def is_weight_available(self, filename: str) -> bool:
        """Check whether the requested model weight file exists on disk."""
        return self.resolve_weight_path(filename).is_file()
