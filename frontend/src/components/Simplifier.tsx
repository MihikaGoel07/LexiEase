import { useState } from 'react';

interface Readability {
  flesch_score?: number;
  grade_level?: number | string;
  level?: string;
}

interface AnalysisResult {
  readability?: Readability;
  word_count?: number;
  sentence_count?: number;
  words?: string[];
  sentences?: string[];
  vocabulary?: Record<string, unknown>;
  sentence_complexity?: Record<string, unknown>;
}

interface APIResponse {
  original_text: string;
  simplified_text: string;
  original_analysis: AnalysisResult;
  simplified_analysis: AnalysisResult;
  original_readability?: Readability;
  simplified_readability?: Readability;
  fallback_used?: boolean;
}

function formatScore(value?: number): string {
  return typeof value === 'number' && Number.isFinite(value)
    ? value.toFixed(2)
    : 'N/A';
}

function getReadability(
  analysis?: AnalysisResult,
  topLevel?: Readability
): Readability {
  return topLevel ?? analysis?.readability ?? {};
}

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
).replace(/\/+$/, '');

export default function Simplifier() {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<APIResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSimplify = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to get started.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/process`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : 'Text processing failed. Please try again.'
        );
      }

      setResult(data as APIResponse);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect. Please check that the backend is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInputText('');
    setResult(null);
    setError(null);
  };

  const originalReadability = result
    ? getReadability(result.original_analysis, result.original_readability)
    : {};

  const simplifiedReadability = result
    ? getReadability(result.simplified_analysis, result.simplified_readability)
    : {};

  const inputClass =
    'w-full min-h-56 p-5 rounded-2xl bg-[#FFFEFB] border border-[#DCD4E7] text-[#302D3D] text-base leading-8 tracking-[0.01em] placeholder:text-[#6A6475] focus:outline-none focus:ring-2 focus:ring-[#9380BD] focus:border-[#9380BD] resize-y';

  return (
    <div className="space-y-8">
      {/* Text input and simplified result */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <label
            htmlFor="original-text"
            className="flex items-center gap-2 text-base font-semibold text-[#493A63]"
          >
            <span aria-hidden="true">✏️</span>
            Original text
          </label>

          <p className="text-sm leading-6 text-[#575267]">
            Paste the text you would like to understand.
          </p>

          <textarea
            id="original-text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Start typing or paste a paragraph here..."
            className={inputClass}
            spellCheck
          />

          <div className="flex items-center justify-between gap-3 text-sm text-[#575267]">
            <span>{inputText.length} characters</span>
            <button
              type="button"
              onClick={handleClear}
              className="px-3 py-2 rounded-lg font-medium text-[#51416F] underline underline-offset-4 hover:bg-[#F0EAF9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#7965A4]"
            >
              Clear text
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <label
            htmlFor="simplified-text"
            className="flex items-center gap-2 text-base font-semibold text-[#345742]"
          >
            <span aria-hidden="true">🌿</span>
            Simplified text
          </label>

          <p className="text-sm leading-6 text-[#465E4E]">
            Your easier-to-read version will appear here.
          </p>

          <div
            id="simplified-text"
            aria-live="polite"
            className="w-full min-h-56 p-5 rounded-2xl bg-[#F0F7F0] border border-[#D4E5D5] text-[#293F31] text-base leading-8 tracking-[0.01em] whitespace-pre-wrap break-words"
          >
            {loading ? (
              <p className="text-[#345742]" role="status">
                Working on your text. Please wait...
              </p>
            ) : error ? (
              <p className="text-[#8A3030]" role="alert">
                {error}
              </p>
            ) : result ? (
              result.simplified_text
            ) : (
              <p className="text-[#526456]">
                Your simplified version will appear here.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main action */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={handleSimplify}
          disabled={loading || !inputText.trim()}
          className="w-full sm:w-auto min-w-56 px-8 py-4 rounded-2xl font-semibold text-base bg-[#69558E] text-white shadow-sm hover:bg-[#554271] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69558E] disabled:opacity-55 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Simplifying your text...' : 'Simplify my text'}
        </button>
      </div>

      {/* Error feedback for empty input or request issues */}
      {error && !loading && (
        <p role="alert" className="text-center text-sm text-[#8A3030]">
          {error}
        </p>
      )}

      {/* Readability comparison */}
      {result && (
        <section
          aria-label="Readability comparison"
          className="pt-7 border-t border-[#E8E0ED] space-y-5"
        >
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-[#39334D]">
              Your readability results
            </h2>
            <p className="text-sm leading-6 text-[#575267]">
              Compare the two versions. A higher Reading Ease Score generally
              means easier text.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#F0EAF9] border border-[#DED2F0] space-y-4">
              <h3 className="text-lg font-semibold text-[#493A63]">
                Original readability
              </h3>

              <Metric
                label="Reading Ease Score"
                value={formatScore(originalReadability.flesch_score)}
              />

              <Metric
                label="Estimated grade level"
                value={String(originalReadability.grade_level ?? 'N/A')}
              />

              {originalReadability.level && (
                <Metric
                  label="Readability"
                  value={originalReadability.level}
                />
              )}
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[#EAF4EC] border border-[#D4E6D7] space-y-4">
              <h3 className="text-lg font-semibold text-[#345742]">
                Simplified readability
              </h3>

              <Metric
                label="Reading Ease Score"
                value={formatScore(simplifiedReadability.flesch_score)}
              />

              <Metric
                label="Estimated grade level"
                value={String(simplifiedReadability.grade_level ?? 'N/A')}
              />

              {simplifiedReadability.level && (
                <Metric
                  label="Readability"
                  value={simplifiedReadability.level}
                />
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm text-[#514D60]">{label}</span>
      <span className="text-lg font-semibold text-[#302D3D] break-words">
        {value}
      </span>
    </div>
  );
}