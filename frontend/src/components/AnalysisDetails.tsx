import type { DifficultWord, SentenceComplexity } from '../types/simplification'

interface AnalysisDetailsProps {
  difficultWords?: DifficultWord[]
  complexity?: SentenceComplexity
}

export default function AnalysisDetails({ difficultWords, complexity }: AnalysisDetailsProps) {
  if (!difficultWords?.length && !complexity) return null

  return (
    <div className="mt-6 grid animate-fadeIn gap-6 md:grid-cols-2">
      {complexity && (
        <div className="rounded-md border border-line bg-white p-5">
          <p className="text-sm font-medium text-ink/80">Sentence Complexity</p>
          <p className="mt-2 font-serif text-2xl text-ink/70">{complexity.complexity_level}</p>
          <p className="mt-1 text-xs text-ink/50">
            Avg. {complexity.average_sentence_length} words/sentence ·{' '}
            {complexity.long_sentences} long sentence
            {complexity.long_sentences === 1 ? '' : 's'}
          </p>
        </div>
      )}

      {Boolean(difficultWords?.length) && (
        <div className="rounded-md border border-line bg-white p-5">
          <p className="text-sm font-medium text-ink/80">Difficult Words</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {difficultWords!.map((w) => (
              <li
                key={w.word}
                title={w.suggestion ? `Try: ${w.suggestion}` : undefined}
                className={`rounded-full px-2.5 py-1 text-xs ${
                  w.difficulty === 'high'
                    ? 'bg-rust/10 text-rust'
                    : 'bg-plum-500/10 text-plum-600'
                }`}
              >
                {w.word}
                {w.suggestion ? ` → ${w.suggestion}` : ''}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
