export interface SimplifyRequest {
  text: string
}

export interface Readability {
  flesch_reading_ease: number
  grade_level: number
  difficulty: 'Easy' | 'Moderate' | 'Hard'
  sentence_count: number
  word_count: number
  avg_sentence_length: number
}

export interface DifficultWord {
  word: string
  difficulty: 'medium' | 'high'
  suggestion?: string
}

export interface SentenceComplexity {
  complexity_level: 'Low' | 'Moderate' | 'High' | 'N/A'
  average_sentence_length: number
  sentence_count: number
  long_sentences: number
}

export interface TextAnalysis {
  readability: Readability
  difficult_words?: DifficultWord[]
  sentence_complexity: SentenceComplexity
}

// Response shape of POST /api/process (the primary pipeline endpoint).
export interface SimplifyResponse {
  original_text: string
  simplified_text: string
  simplification_status: string
  simplification_method: string
  original_analysis: TextAnalysis
  simplified_analysis: Omit<TextAnalysis, 'difficult_words'>
}

export type ApiErrorKind = 'empty_input' | 'network' | 'server' | 'invalid_response'

export class ApiError extends Error {
  kind: ApiErrorKind
  constructor(kind: ApiErrorKind, message: string) {
    super(message)
    this.kind = kind
  }
}
