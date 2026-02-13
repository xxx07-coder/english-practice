import { VocabSuggestion } from '@/services/types';
import SpeakButton from '@/components/shared/SpeakButton';

interface SuggestionCardProps {
  suggestion: VocabSuggestion;
}

export default function SuggestionCard({ suggestion }: SuggestionCardProps) {
  return (
    <div className="rounded-lg border border-border bg-surface-alt p-4">
      <div className="mb-2 flex items-baseline gap-2">
        <span className="text-lg font-semibold text-primary">{suggestion.word}</span>
        <SpeakButton text={suggestion.word} size="sm" />
        <span className="text-xs font-medium text-muted">({suggestion.partOfSpeech})</span>
      </div>
      <p className="mb-3 text-sm leading-relaxed text-text">{suggestion.explanation}</p>
      <div className="space-y-1.5">
        {suggestion.examples.map((example, i) => (
          <div key={i} className="flex items-start gap-1.5">
            <p className="text-sm italic text-text-light">
              &ldquo;{example}&rdquo;
            </p>
            <SpeakButton text={example} size="sm" className="shrink-0 mt-0.5" />
          </div>
        ))}
      </div>
    </div>
  );
}
