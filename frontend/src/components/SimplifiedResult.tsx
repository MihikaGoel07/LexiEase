import { useState } from 'react'
import { Check, Copy, RotateCw } from 'lucide-react'

interface SimplifiedResultProps {
  text: string
  hasError: boolean
  onRegenerate: () => void
  canRegenerate: boolean
  isLoading: boolean
}

export default function SimplifiedResult({
  text,
  hasError,
  onRegenerate,
  canRegenerate,
  isLoading,
}: SimplifiedResultProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard write failed — nothing destructive to recover from.
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-ink/80">Simplified Text</span>
        {text && !hasError && (
          <div className="flex items-center gap-3">
            {canRegenerate && (
              <button
                type="button"
                onClick={onRegenerate}
                disabled={isLoading}
                className="focus-ring inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-ink/60 transition-colors hover:text-ink disabled:opacity-50"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                Regenerate
              </button>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="focus-ring inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-plum-500 transition-colors hover:text-plum-600"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`mt-3 h-56 w-full flex-1 overflow-y-auto rounded-md border p-4 text-base leading-relaxed md:h-72 ${
          hasError
            ? 'border-rust/30 bg-rust/5 text-rust'
            : 'border-line bg-white text-ink'
        }`}
      >
        {text ? (
          <p className="animate-fadeIn whitespace-pre-wrap">{text}</p>
        ) : (
          <p className="text-ink/35">Your simplified text will appear here.</p>
        )}
      </div>
    </div>
  )
}
