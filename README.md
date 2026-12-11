# ORBITRA RESCUE

**Agentic AI-Powered Disaster Assessment & Emergency Response Decision-Support System**

Built for **PromptWars × TechSpark**.

ORBITRA RESCUE is a modular application intended to help responders review disaster imagery, inspect geospatial context, and prioritize follow-up assessment. The initial demonstration scenario is flooding in Chennai.

> **Important:** This is a prototype and decision-support tool, not an emergency dispatch system. Model outputs and sample map data must be independently verified by trained responders. Never use demo metrics as live incident information.

## Current capabilities

- React + Vite dashboard with interactive Chennai map layers.
- Clearly labelled demonstration markers, sample detections, and sample response recommendations.
- FastAPI health endpoint and validated image-upload endpoint.
- Optional local YOLO inference when a compatible model file and the Ultralytics runtime are configured.
- Live inference results are displayed separately from demo records.
- Image-pixel bounding boxes are reported honestly; GPS coordinates are not inferred from ordinary image pixels.
- CSV and GeoJSON exports remain explicitly labelled as demo data until connected to a verified live analysis result.

## Project structure

```text
ORBITRA-RESCUE/
├── frontend/                 # React + Vite + Tailwind + Leaflet
│   └── src/
│       ├── components/       # Dashboard, map, upload and result panels
│       └── services/api.js   # Backend API client
└── backend/
    ├── app/
    │   ├── api/routes/       # Health and image-analysis endpoints
    │   ├── agents/           # Agent interfaces (orchestration is future work)
    │   ├── ai_models/        # External model-weight registry
    │   ├── image_processing/
    │   ├── geospatial/
    │   ├── services/         # Optional YOLO inference service
    │   └── main.py
    └── tests/
```

## Run locally

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

Python 3.11+ is recommended.

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Health check: `GET http://127.0.0.1:8000/api/v1/health`

API documentation: `http://127.0.0.1:8000/docs`

## Enable local image inference

The repository intentionally does not contain model weights.

1. Install the optional inference runtime inside the backend environment: `pip install ultralytics`.
2. Place a compatible trained YOLO model at `backend/weights/best.pt` (or configure another path).
3. Set `MODEL_WEIGHTS_DIR=./weights` and `MODEL_FILENAME=best.pt` in the backend environment.
4. Restart the backend and upload a JPEG, PNG, or WebP image from the Image Analysis panel.

The endpoint is `POST /api/v1/analysis/image` using multipart field `file`. It returns class labels, confidence scores, and bounding boxes in image-pixel coordinates. If the runtime or weights are missing, the API returns a clear HTTP 503 response rather than inventing detections.

A general-purpose model may not recognize flood-specific conditions reliably. For a credible disaster-assessment demo, train or validate a suitable model against a documented dataset before presenting its output as flood intelligence.

## Tests

```bash
cd backend
pytest
```

The tests cover health status, upload validation, successful inference-response handling with a mocked model, and missing-model behavior.

## Data and model safety

- Keep model weights, videos, and datasets outside Git.
- Never commit API keys, credentials, private datasets, or personal information.
- Demo map values are illustrative only and are not verified live conditions.
- AI detections require human review; bounding boxes alone do not establish a person's condition, building safety, or route accessibility.
