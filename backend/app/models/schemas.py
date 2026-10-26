from pydantic import BaseModel, field_validator

MAX_LENGTH = 5000


class TextRequest(BaseModel):
    text: str

    @field_validator("text")
    @classmethod
    def validate_text(cls, v: str) -> str:
        if v is None or v.strip() == "":
            raise ValueError("Text cannot be empty.")
        if len(v) > MAX_LENGTH:
            raise ValueError(f"Text too long (max {MAX_LENGTH} characters).")
        return v
