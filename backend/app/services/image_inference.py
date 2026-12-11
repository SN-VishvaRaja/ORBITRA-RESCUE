"""Optional YOLO image inference. Model weights stay outside Git."""
from functools import lru_cache
from io import BytesIO
from pathlib import Path
from typing import Any

from PIL import Image

from app.core.config import get_settings


class ModelUnavailableError(RuntimeError):
    """Raised when the optional inference runtime or model weights are missing."""


@lru_cache(maxsize=2)
def _load_model(model_path: str) -> Any:
    path = Path(model_path)
    if not path.is_file():
        raise ModelUnavailableError(
            f"Model weights were not found at {path}. Configure MODEL_WEIGHTS_DIR "
            "and ORBITRA_MODEL_FILENAME, then add your trained weights locally."
        )
    try:
        from ultralytics import YOLO
    except ImportError as exc:
        raise ModelUnavailableError(
            "The optional Ultralytics runtime is not installed. Install it with "
            "'pip install ultralytics' in the backend environment."
        ) from exc
    return YOLO(str(path))


def analyze_image(image_bytes: bytes) -> dict[str, Any]:
    """Run a configured YOLO model and return pixel-space detections."""
    settings = get_settings()
    model_path = Path(settings.model_weights_dir) / settings.model_filename
    model = _load_model(str(model_path.resolve()))

    with Image.open(BytesIO(image_bytes)) as source:
        image = source.convert("RGB")
        width, height = image.size

    predictions = model.predict(source=image, verbose=False)
    if not predictions:
        detections: list[dict[str, Any]] = []
    else:
        result = predictions[0]
        names = result.names
        detections = []
        if result.boxes is not None:
            for box in result.boxes:
                class_id = int(box.cls.item())
                coordinates = [round(float(value), 2) for value in box.xyxy[0].tolist()]
                detections.append(
                    {
                        "class_id": class_id,
                        "class_name": str(names[class_id]),
                        "confidence": round(float(box.conf.item()), 4),
                        "bbox_xyxy": coordinates,
                    }
                )

    return {
        "status": "completed",
        "model": settings.model_filename,
        "image_width": width,
        "image_height": height,
        "detection_count": len(detections),
        "detections": detections,
        "coordinate_note": (
            "Bounding boxes are image-pixel coordinates, not GPS coordinates. "
            "Georeferencing requires suitable image metadata or an orthorectified source."
        ),
        "safety_note": (
            "AI output is decision support only. Verify detections and conditions "
            "with trained responders before making operational decisions."
        ),
    }
