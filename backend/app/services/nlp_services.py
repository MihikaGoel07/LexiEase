"""
NLP preprocessing service.

Performs lightweight tokenization/statistics WITHOUT ever modifying
the original text that gets sent back to the frontend.
"""

import nltk

nltk.download("punkt", quiet=True)
nltk.download("punkt_tab", quiet=True)

from nltk.tokenize import sent_tokenize, word_tokenize


def preprocess_text(text: str) -> dict:
    """
    Basic preprocessing / linguistic stats.
    The original_text field is always the untouched input.
    """
    sentences = sent_tokenize(text)
    words = word_tokenize(text)

    return {
        "original_text": text,  # never altered
        "sentence_count": len(sentences),
        "word_count": len(words),
        "sentences": sentences,
    }
