"""
Quick manual test script for the LexiEase API.

Run the server first:
    uvicorn app.main:app --reload

Then in another terminal:
    python test_api.py
"""

import requests

BASE_URL = "http://127.0.0.1:8000"

SAMPLE_TEXT = "The committee deemed the proposal unnecessarily complicated."


def test_root():
    r = requests.get(f"{BASE_URL}/")
    print("GET / ->", r.status_code, r.json())


def test_health():
    r = requests.get(f"{BASE_URL}/health")
    print("GET /health ->", r.status_code, r.json())


def test_analyze():
    r = requests.post(f"{BASE_URL}/analyze", json={"text": SAMPLE_TEXT})
    print("POST /analyze ->", r.status_code, r.json())


def test_simplify():
    r = requests.post(f"{BASE_URL}/api/simplify", json={"text": SAMPLE_TEXT})
    print("POST /api/simplify ->", r.status_code, r.json())


def test_process():
    r = requests.post(f"{BASE_URL}/api/process", json={"text": SAMPLE_TEXT})
    print("POST /api/process ->", r.status_code, r.json())


def test_empty_input():
    r = requests.post(f"{BASE_URL}/api/process", json={"text": "   "})
    print("POST /api/process (empty) ->", r.status_code, r.json())


if __name__ == "__main__":
    test_root()
    test_health()
    test_analyze()
    test_simplify()
    test_process()
    test_empty_input()
