import re
import torch
from difflib import SequenceMatcher
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

MODEL_NAME = "google/flan-t5-base"

try:
    tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
    model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)
    model.eval()
    MODEL_LOADED = True
    print("LexiEase model loaded successfully.")
except Exception as exc:
    print(f"Model loading failed: {exc}")
    tokenizer = None
    model = None
    MODEL_LOADED = False


def rule_based_simplify(text: str) -> str:
    """Simplify common academic and technical phrases."""

    replacements = [
        # Longer phrases first to avoid partial replacements.
        (
            r"\bthe implementation of innovative methodologies\b",
            "new methods",
        ),
        (
            r"\binnovative methodologies\b",
            "new methods",
        ),
        (
            r"\bfacilitates the enhancement of productivity\b",
            "helps people work faster",
        ),
        (
            r"\bthe enhancement of productivity\b",
            "better work performance",
        ),
        (
            r"\bthe reduction of unnecessary operational complexity\b",
            "making tasks easier",
        ),
        (
            r"\bunnecessary operational complexity\b",
            "unneeded complexity",
        ),
        (
            r"\boperational complexity\b",
            "complexity of tasks",
        ),
        (r"\bthe implementation of\b", "using"),
        (
            r"\bsophisticated computational methodologies\b",
            "advanced computer methods",
        ),
        (r"\bcomputational methodologies\b", "computer methods"),
        (r"\bcomputational methodology\b", "computer method"),
        (r"\bnecessitates the integration of\b", "requires"),
        (
            r"\bmultifaceted analytical frameworks\b",
            "several analysis tools",
        ),
        (r"\banalytical frameworks\b", "analysis tools"),
        (r"\bto facilitate the optimization of\b", "to improve"),
        (r"\boperational efficiency\b", "efficiency"),
        (r"\bthe utilization of\b", "using"),
        (r"\bconventional approaches\b", "traditional methods"),
        (r"\bfrequently introduces\b", "often causes"),
        (
            r"\bsubstantial computational overhead\b",
            "high computing costs",
        ),
        (r"\bthereby compromising\b", "which can reduce"),
        (
            r"\bthe scalability and reliability of the resulting systems\b",
            "how well the systems can grow and work reliably",
        ),
        (r"\bscalability\b", "ability to handle more work"),
        (r"\breliability\b", "dependability"),
        (r"\bconsequently\b", "so"),
        (r"\bfurthermore\b", "also"),
        (r"\bmust investigate\b", "should study"),
        (r"\balternative methodologies\b", "other methods"),
        (r"\bmethodologies\b", "methods"),
        (r"\bmethodology\b", "method"),
        (r"\benhance performance\b", "improve results"),
        (
            r"\bwhile minimizing resource consumption\b",
            "while using fewer resources",
        ),
        (
            r"\bmaintaining computational accuracy\b",
            "keeping results accurate",
        ),
        (r"\bcomputational accuracy\b", "accuracy"),
        (r"\bcomputational resources\b", "computing resources"),
        (r"\bcomputational\b", "computing"),
        (r"\boptimization\b", "improvement"),
        (r"\boptimize\b", "improve"),
        (r"\bfacilitate\b", "help"),
        (r"\butilization\b", "use"),
        (r"\butilize\b", "use"),
        (r"\butilizes\b", "uses"),
        (r"\butilizing\b", "using"),
        (r"\bnecessitates\b", "requires"),
        (r"\bnecessitate\b", "require"),
        (r"\bmultifaceted\b", "complex"),
        (r"\bsophisticated\b", "advanced"),
        (r"\bsubstantial\b", "large"),
        (r"\bapproximately\b", "about"),
        (r"\bdemonstrates\b", "shows"),
        (r"\bdemonstrated\b", "showed"),
        (r"\bmitigating\b", "reducing"),
        (r"\bmitigate\b", "reduce"),
        (r"\bassociated with\b", "related to"),
        (r"\bprior to\b", "before"),
        (r"\bcommence\b", "start"),
        (r"\bterminate\b", "end"),
        (r"\bsubsequently\b", "later"),
        (r"\bnotwithstanding\b", "despite"),
        (r"\bubiquity\b", "widespread use"),
        (r"\bcontemporary\b", "modern"),
        (r"\bindividuals\b", "people"),
        (r"\bencounter\b", "face"),
        (r"\binsurmountable\b", "unsolvable"),
        (r"\bconvoluted\b", "confusing"),
    ]

    result = text.strip()

    for pattern, replacement in replacements:
        result = re.sub(
            pattern,
            replacement,
            result,
            flags=re.IGNORECASE,
        )

    # Clean up extra spaces and spaces before punctuation.
    result = re.sub(r"\s+", " ", result)
    result = re.sub(r"\s+([,.!?;:])", r"\1", result)
    result = re.sub(r"([.!?])([A-Za-z])", r"\1 \2", result)
    result = result.strip()

    if result:
        result = result[0].upper() + result[1:]

    return result


def simplify_text(text: str) -> dict:
    text = text.strip()

    if not text:
        return {
            "simplified_text": "",
            "fallback_used": False,
            "unchanged_output": False,
            "method": "empty_input",
        }

    # Try the AI model first.
    if MODEL_LOADED:
        try:
            prompt = (
                "Simplify this text into clear, easy-to-understand English "
                "using simple words and shorter sentences:\n\n"
                f"{text}"
            )

            inputs = tokenizer(
                prompt,
                return_tensors="pt",
                truncation=True,
                max_length=512,
            )

            with torch.no_grad():
                outputs = model.generate(
                    **inputs,
                    max_new_tokens=256,
                    num_beams=4,
                    no_repeat_ngram_size=3,
                    repetition_penalty=1.3,
                    early_stopping=True,
                )

            generated = tokenizer.decode(
                outputs[0],
                skip_special_tokens=True,
            ).strip()

            generated = re.sub(
                r"^(simplified text|simple version)\s*:\s*",
                "",
                generated,
                flags=re.IGNORECASE,
            ).strip().strip('"')

            # Reject outputs that are near-exact copies of the input.
            similarity = (
                SequenceMatcher(None, text.lower(), generated.lower()).ratio()
                if generated
                else 1.0
            )
            print(f"FLAN-T5 output (similarity={similarity:.2f}): {generated}")

            if generated and similarity < 0.88:
                return {
                    "simplified_text": generated,
                    "fallback_used": False,
                    "unchanged_output": False,
                    "method": "flan-t5",
                }

            print(
                "AI output was too similar to the input; "
                "applying rule-based simplification."
            )

        except Exception as exc:
            print(f"AI simplification failed: {exc}")

    # Use the rule-based fallback if the model fails or copies the input.
    simplified = rule_based_simplify(text)

    unchanged = (
        " ".join(simplified.lower().split())
        == " ".join(text.lower().split())
    )

    return {
        "simplified_text": simplified,
        "fallback_used": True,
        "unchanged_output": unchanged,
        "method": "rule-based" if not unchanged else "unchanged",
    }