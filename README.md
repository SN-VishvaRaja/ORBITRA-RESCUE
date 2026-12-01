# ORBITRA RESCUE

**Agentic AI-Powered Disaster Assessment and Emergency Response System**

Built for **PromptWars × TechSpark**.

ORBITRA RESCUE is a modular web application designed to combine satellite imagery, UAV imagery/videos, and geographical information to understand disaster situations, detect objects, assess damage, estimate real-world ground coordinates, and recommend prioritized emergency response actions using specialized AI agents.

- **Initial Demonstration Scenario:** Floods
- **Extensible Architecture:** Designed to support additional disaster types (earthquakes, landslides, wildfires) in future phases.

---

## Project Structure

```text
ORBITRA-RESCUE/
├── .env.example                 # Environment variable template (no secrets)
├── .gitignore                   # Excludes node_modules, venvs, weights, datasets, outputs
├── EVALUATION_CHECKLIST.md      # Tracks all 6 AI evaluation parameters & 7 requirements
├── README.md                    # Project documentation
├── frontend/                    # React + Vite + Tailwind CSS + Leaflet UI
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       └── services/
│           └── api.js
└── backend/                     # Python + FastAPI modular backend
    ├── requirements.txt
    ├── app/
    │   ├── main.py              # FastAPI application entry point
    │   ├── core/                # Configuration & settings
    │   ├── api/routes/          # REST API endpoints (health, future modules)
    │   ├── agents/              # Specialized AI agent interfaces
    │   ├── ai_models/           # Model registry & inference wrappers (weights external)
    │   ├── image_processing/    # OpenCV frame & image preprocessing
    │   ├── geospatial/          # Georeferencing & GeoPandas spatial analysis
    │   ├── database/            # SQLite connection & persistence layer
    │   └── services/            # Application orchestration services
    └── tests/                   # Pytest unit & API integration tests
```

---

## Running Independently

### 1. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` by default.

### 2. Backend (FastAPI)

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# Linux/macOS:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Health check endpoint: `GET http://127.0.0.1:8000/api/v1/health`

Run backend tests:

```bash
cd backend
pytest
```

---

## Model Weights & Datasets (External Storage)

To keep the Git repository under **10 MB** and maintain a single `main` branch:
- **Do not commit** YOLO/vision weights (`*.pt`, `*.onnx`), UAV videos, or satellite datasets.
- Place downloaded model weights in `backend/weights/` (gitignored) and configure `MODEL_WEIGHTS_DIR` in `.env`.
- Place local test datasets in `datasets/` (gitignored) and configure `DATASETS_DIR` in `.env`.

Instructions for downloading specific pre-trained weights and sample flood datasets will be added when the AI pipeline phase begins.
