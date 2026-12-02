LexiEase — AI-Based Dyslexia-Friendly Text Simplification & Reading Assistant
=============================================================================

An assistive reading web application combining transformer-based NLP (google/flan-t5-base), rule-based lexical simplification, and dyslexia-friendly UI ergonomics to improve reading comprehension and reduce cognitive load.

1. Project Overview
-------------------
LexiEase is a full-stack NLP reading assistant designed to transform complex, dense text into clear, accessible, and easy-to-read content. Users can paste any paragraph into a single-page workspace and instantly receive simplified output alongside real-time readability diagnostics.

2. Problem Statement
--------------------
Dense academic, technical, and web text creates significant reading barriers for individuals with dyslexia due to complex sentence structures, low-frequency vocabulary, and visual crowding. Existing tools either focus solely on visual font changes or rely on generic summarization that drops important details.

3. Objectives
-------------
- Quantify text complexity in real time using established linguistic readability metrics.
- Simplify complex sentences via a hybrid FLAN-T5-Base transformer and rule-based NLP pipeline while preserving core meaning.
- Deliver a clean, single-page, dyslexia-friendly reading interface that minimizes visual strain.

4. Features and Functionalities
-------------------------------
- Hybrid Text Simplification: Combines Google FLAN-T5-Base sequence-to-sequence generation with rule-based lexical substitution for reliable simplification.
- Real-Time Readability Analytics: Evaluates sentence difficulty, syllable counts, and word frequency using NLTK, TextStat, and WordFreq.
- Single-Page Reading Workspace: Paste any passage, click Analyze, and inspect readability metrics alongside simplified text on one unified screen.
- Dyslexia-Friendly Ergonomics: Clean typography, generous line spacing, and low-glare contrast tailored for comfortable reading.

5. System Architecture
----------------------
```text
[React + TypeScript + Tailwind CSS UI]
                  │
                  ▼  (REST API / JSON)
         [FastAPI Backend]
            ├── text_analysis.py (NLTK, TextStat, WordFreq)
            └── simplification_service.py (FLAN-T5-Base + Rule-Based Engine)