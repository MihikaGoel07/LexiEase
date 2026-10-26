import { ApiError, type SimplifyResponse } from '../types/simplification'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000'
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

const MOCK_DELAY_MS = 900

function buildMockResponse(text: string): SimplifyResponse {
  const trimmed = text.trim()
  // Not a real simplifier — just a deterministic stand-in, shaped like the
  // real POST /api/process response, so the UI can be built/demoed before
  // the FastAPI backend is running.
  const simplified =
    trimmed.length > 0
      ? `${trimmed.slice(0, 1).toUpperCase()}${trimmed.slice(1)}`
          .replace(/\butilize\b/gi, 'use')
          .replace(/\bnecessitates?\b/gi, 'needs')
          .replace(/\bsubsequently\b/gi, 'later')
      : trimmed

  const mockReadability = {
    flesch_reading_ease: 42,
    grade_level: 11.2,
    difficulty: 'Hard' as const,
    sentence_count: 1,
    word_count: trimmed.split(/\s+/).filter(Boolean).length,
    avg_sentence_length: trimmed.split(/\s+/).filter(Boolean).length,
  }

  return {
    original_text: trimmed,
    simplified_text: `${simplified} (mock simplified output)`,
    simplification_status: 'success',
    simplification_method: 'mock',
    original_analysis: {
      readability: mockReadability,
      difficult_words: [],
      sentence_complexity: {
        complexity_level: 'Moderate',
        average_sentence_length: mockReadability.word_count,
        sentence_count: 1,
        long_sentences: 0,
      },
    },
    simplified_analysis: {
      readability: { ...mockReadability, flesch_reading_ease: 71, grade_level: 6.1, difficulty: 'Easy' },
      sentence_complexity: {
        complexity_level: 'Low',
        average_sentence_length: mockReadability.word_count,
        sentence_count: 1,
        long_sentences: 0,
      },
    },
  }
}

/**
 * Sends text to the LexiEase backend's full pipeline endpoint and returns
 * the simplification + readability/vocabulary/complexity analysis.
 * Set VITE_USE_MOCK=true to bypass the network call during frontend development.
 */
export async function simplifyText(text: string): Promise<SimplifyResponse> {
  const trimmed = text.trim()

  if (!trimmed) {
    throw new ApiError('empty_input', 'Please enter some text to simplify.')
  }

  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS))
    return buildMockResponse(trimmed)
  }

  let response: Response
  try {
    response = await fetch(`${API_URL}/api/process`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: trimmed }),
    })
  } catch {
    throw new ApiError(
      'network',
      'Unable to analyze the text. Please make sure the backend server is running and try again.',
    )
  }

  if (!response.ok) {
    let detail = ''
    try {
      const errBody = await response.json()
      if (errBody && typeof errBody.detail === 'string') detail = errBody.detail
    } catch {
      // ignore — fall back to generic message below
    }
    throw new ApiError(
      'server',
      detail || 'Something went wrong while simplifying your text. Please try again.',
    )
  }

  let data: unknown
  try {
    data = await response.json()
  } catch {
    throw new ApiError('invalid_response', 'Received an unexpected response from the server.')
  }

  if (
    typeof data !== 'object' ||
    data === null ||
    typeof (data as SimplifyResponse).simplified_text !== 'string'
  ) {
    throw new ApiError('invalid_response', 'Received an unexpected response from the server.')
  }

  return data as SimplifyResponse
}
