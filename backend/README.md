# LexiEase Backend

AI-powered text simplification API (FastAPI + Transformers).

## Setup

```powershell
cd backend
venv\Scripts\activate
pip install -r requirements.txt
```

## Run

```powershell
uvicorn app.main:app --reload
```

Swagger docs: http://127.0.0.1:8000/docs

## Endpoints

- `GET /` — welcome/status
- `GET /health` — health check + model_loaded flag
- `POST /analyze` — readability + vocabulary + complexity analysis (no simplification)
- `POST /api/simplify` — simplification only
- `POST /api/process` — full pipeline (recommended for the React frontend)

### Example request body (all POST endpoints)

```json
{ "text": "The committee deemed the proposal unnecessarily complicated." }
```

## Test script

```powershell
python test_api.py
```

(requires `pip install requests`, and the server must already be running)

## Notes on the simplification model

`eilamc14/t5-base-text-simplification` echoed input unchanged and was dropped.
This backend uses `google/flan-t5-base` with an explicit simplification
instruction prompt ("instruction-prompted flan-t5"). Every simplify response
includes `status` and `method` fields so this is never misrepresented as a
dedicated simplification-only model — if the model fails or makes no real
change, `status` reports `fallback_no_change` or `error: ...` instead of
faking a result.

## Frontend integration

```
VITE_API_URL=http://127.0.0.1:8000
```

Primary call for the React app: `POST /api/process`.
CORS is enabled for `http://localhost:5173` and `http://127.0.0.1:5173`.
