
import nltk
import textstat
from wordfreq import zipf_frequency


def ensure_nltk_resources():
    """Ensure the NLTK tokenizer resources are available."""
    resources = [
        ("tokenizers/punkt", "punkt"),
        ("tokenizers/punkt_tab", "punkt_tab"),
    ]

    for resource_path, package_name in resources:
        try:
            nltk.data.find(resource_path)
        except LookupError:
            nltk.download(package_name, quiet=True)


ensure_nltk_resources()


class TextAnalyzer:
    def preprocess(self, text: str) -> dict:
        """Tokenize text into sentences and words for basic statistics."""
        text = text.strip()

        if not text:
            return {
                "sentence_count": 0,
                "word_count": 0,
                "sentences": [],
                "words": [],
            }

        sentences = nltk.sent_tokenize(text)
        words = nltk.word_tokenize(text)
        words_only = [word for word in words if word.isalnum()]

        return {
            "sentence_count": len(sentences),
            "word_count": len(words_only),
            "sentences": sentences,
            "words": words_only,
        }

    def calculate_readability(self, text: str) -> dict:
        """Calculate Flesch Reading Ease score and grade level."""
        if not text.strip():
            return {
                "flesch_score": 0.0,
                "grade_level": 0.0,
                "level": "Unavailable",
            }

        score = textstat.flesch_reading_ease(text)
        grade = textstat.flesch_kincaid_grade(text)

        if score >= 80:
            level = "Very Easy"
        elif score >= 60:
            level = "Easy / Conversational"
        elif score >= 40:
            level = "Moderate"
        else:
            level = "Difficult"

        return {
            "flesch_score": round(score, 2),
            "grade_level": round(grade, 1),
            "level": level,
        }

    def analyze_vocabulary(self, text: str) -> dict:
        """Identify uncommon words using the Zipf frequency scale."""
        words = nltk.word_tokenize(text)
        words_only = sorted({
            word.lower()
            for word in words
            if word.isalpha() and len(word) > 3
        })

        difficult_words = []

        for word in words_only:
            frequency = zipf_frequency(word, "en")

            if 0 < frequency < 3.5:
                difficult_words.append({
                    "word": word,
                    "frequency_score": round(frequency, 2),
                })

        return {
            "difficult_count": len(difficult_words),
            "difficult_words": difficult_words,
        }

    def assess_complexity(self, text: str) -> dict:
        """Analyze sentence length as a basic complexity indicator."""
        sentences = nltk.sent_tokenize(text)

        if not sentences:
            return {
                "avg_sentence_length": 0.0,
                "complexity_rating": "Low",
            }

        words = nltk.word_tokenize(text)
        words_only = [word for word in words if word.isalnum()]
        average_length = len(words_only) / len(sentences)

        if average_length > 25:
            rating = "High"
        elif average_length > 15:
            rating = "Moderate"
        else:
            rating = "Low"

        return {
            "avg_sentence_length": round(average_length, 1),
            "complexity_rating": rating,
        }

    def analyze_all(self, text: str) -> dict:
        """Run the complete text analysis pipeline."""
        text = text.strip()

        if not text:
            return {
                "sentence_count": 0,
                "word_count": 0,
                "sentences": [],
                "words": [],
                "readability": self.calculate_readability(""),
                "vocabulary": {
                    "difficult_count": 0,
                    "difficult_words": [],
                },
                "sentence_complexity": {
                    "avg_sentence_length": 0.0,
                    "complexity_rating": "Low",
                },
            }

        stats = self.preprocess(text)
        readability = self.calculate_readability(text)
        vocabulary = self.analyze_vocabulary(text)
        complexity = self.assess_complexity(text)

        return {
            "sentence_count": stats["sentence_count"],
            "word_count": stats["word_count"],
            "sentences": stats["sentences"],
            "words": stats["words"],
            "readability": readability,
            "vocabulary": vocabulary,
            "sentence_complexity": complexity,
        }


# Create one reusable analyzer instance.
text_analyzer = TextAnalyzer()
def analyze_text(text: str) -> dict:
    """Analyze text using the existing TextAnalyzer class."""
    return text_analyzer.analyze_all(text)


