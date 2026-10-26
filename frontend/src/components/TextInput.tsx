import { Clipboard, Eraser } from 'lucide-react'

const EXAMPLE_TEXT =
  'Although plants use sunlight to produce energy, the process involves several chemical reactions that depend on water, carbon dioxide, and environmental conditions.'

const MAX_CHARS = 5000

interface TextInputProps {
  value: string
  onChange: (value: string) => void
  disabled: boolean
}

function countWords(text: string): number {
  const trimmed = text.trim()
  return trimmed ? trimmed.split(/\s+/).length : 0
}

export default function TextInput({ value, onChange, disabled }: TextInputProps) {
  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText()
      if (clipboardText) onChange(clipboardText.slice(0, MAX_CHARS))
    } catch {
      // Clipboard access denied or unavailable — silently ignore.
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <label htmlFor="original-text" className="text-sm font-medium text-ink/80">
          Original Text
        </label>
        <button
          type="button"
          onClick={() => onChange(EXAMPLE_TEXT)}
          disabled={disabled}
          className="focus-ring rounded-sm text-sm text-plum-500 transition-colors hover:text-plum-600 disabled:opacity-50"
        >
          Try an example
        </button>
      </div>

      <textarea
        id="original-text"
        value={value}
        disabled={disabled}
        maxLength={MAX_CHARS}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste or type complex text here..."
        aria-describedby="original-text-count"
        className="focus-ring mt-3 h-56 w-full flex-1 resize-none rounded-md border border-line bg-paper p-4 text-base leading-relaxed text-ink placeholder:text-ink/35 disabled:opacity-60 md:h-72"
      />

      <div className="mt-3 flex items-center justify-between">
        <p id="original-text-count" className="text-xs text-ink/50">
          {value.length.toLocaleString()} / {MAX_CHARS.toLocaleString()} characters ·{' '}
          {countWords(value)} words
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePaste}
            disabled={disabled}
            className="focus-ring inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-ink/60 transition-colors hover:text-ink disabled:opacity-50"
          >
            <Clipboard className="h-3.5 w-3.5" aria-hidden="true" />
            Paste
          </button>
          <button
            type="button"
            onClick={() => onChange('')}
            disabled={disabled || value.length === 0}
            className="focus-ring inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-ink/60 transition-colors hover:text-ink disabled:opacity-50"
          >
            <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>
        </div>
      </div>
    </div>
  )
}
