from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.services.text_analysis import analyze_text
from app.services.simplification_service import simplify_text


app = FastAPI(title="LexiEase API")


# Allow both local Vite and deployed frontend domains to call the backend.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class TextRequest(BaseModel):
    text: str = Field(..., min_length=1)


@app.get("/")
def root():
    return {"message": "LexiEase API is running"}


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.post("/api/process")
def process_text(req: TextRequest):
    original_text = req.text.strip()

    if not original_text:
        raise HTTPException(
            status_code=400,
            detail="Please enter some text to analyze.",
        )

    try:
        # Analyze the original text.
        original_analysis = analyze_text(original_text)

        # Generate a simplified version.
        simplification_result = simplify_text(original_text)

        simplified_text = simplification_result.get(
            "simplified_text", original_text
        )

        if not isinstance(simplified_text, str) or not simplified_text.strip():
            simplified_text = original_text

        # Analyze the generated text.
        simplified_analysis = analyze_text(simplified_text)

        # Extract readability metrics for convenient frontend access.
        original_readability = original_analysis.get("readability", {})
        simplified_readability = simplified_analysis.get("readability", {})

        return {
            "original_text": original_text,
            "simplified_text": simplified_text,
            "original_analysis": original_analysis,
            "simplified_analysis": simplified_analysis,
            "original_readability": original_readability,
            "simplified_readability": simplified_readability,
            "fallback_used": simplification_result.get(
                "fallback_used", False
            ),
        }

    except Exception as exc:
        print(f"Text processing error: {exc}")
        raise HTTPException(
            status_code=500,
            detail="Text processing failed. Check the backend terminal for details.",
        ) from exc