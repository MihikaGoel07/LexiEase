import type { Readability } from '../types/simplification'

interface ReadabilityCardProps {
  before?: Readability
  after?: Readability
}

export default function ReadabilityCard({ before, after }: ReadabilityCardProps) {
  if (!before && !after) return null

  return (
    <div className="mt-6 animate-fadeIn rounded-md border border-line bg-white p-5">
      <p className="text-sm font-medium text-ink/80">Readability</p>
      <div className="mt-4 grid grid-cols-2 gap-6">
        <div>
          <p className="text-xs uppercase tracking-wide text-ink/40">Before</p>
          <p className="mt-1 font-serif text-2xl text-ink/70">
            {before?.flesch_reading_ease ?? '—'}
          </p>
          <p className="text-xs text-ink/40">
            {before ? `${before.difficulty} · grade ${before.grade_level}` : ''}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-plum-500">After</p>
          <p className="mt-1 font-serif text-2xl text-plum-600">
            {after?.flesch_reading_ease ?? '—'}
          </p>
          <p className="text-xs text-ink/40">
            {after ? `${after.difficulty} · grade ${after.grade_level}` : ''}
          </p>
        </div>
      </div>
    </div>
  )
}
