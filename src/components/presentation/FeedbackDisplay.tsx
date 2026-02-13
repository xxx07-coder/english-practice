import { PresentationFeedback } from '@/services/types';
import { cn } from '@/lib/utils';
import SpeakButton from '@/components/shared/SpeakButton';

interface FeedbackDisplayProps {
  feedback: PresentationFeedback;
}

export default function FeedbackDisplay({ feedback }: FeedbackDisplayProps) {
  const scoreColor =
    feedback.score >= 8
      ? 'text-success bg-success/10 border-success/30'
      : feedback.score >= 6
      ? 'text-warning bg-warning/10 border-warning/30'
      : 'text-error bg-error/10 border-error/30';

  return (
    <div className="animate-fade-in space-y-5">
      {/* Score and Assessment */}
      <div className="flex items-start gap-4">
        <div
          className={cn(
            'flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border text-xl font-bold',
            scoreColor
          )}
        >
          {feedback.score}
        </div>
        <p className="text-sm leading-relaxed text-text">{feedback.overallAssessment}</p>
      </div>

      {/* Phrasing Suggestions */}
      {feedback.phrasingSuggestions.length > 0 && (
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">
            Phrasing Improvements
          </h4>
          <div className="space-y-3">
            {feedback.phrasingSuggestions.map((suggestion, i) => (
              <div key={i} className="rounded-lg border border-border bg-surface-alt p-3">
                <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                  <span className="text-sm text-error line-through">
                    {suggestion.original}
                  </span>
                  <span className="hidden text-muted sm:inline">&rarr;</span>
                  <span className="text-sm font-medium text-success">
                    {suggestion.improved}
                  </span>
                </div>
                <p className="text-xs text-text-light">{suggestion.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Business English Tips */}
      {feedback.businessEnglishTips.length > 0 && (
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">
            Business English Tips
          </h4>
          <ul className="space-y-2">
            {feedback.businessEnglishTips.map((tip, i) => (
              <li key={i} className="flex gap-2 text-sm text-text">
                <span className="shrink-0 text-primary">&#8226;</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Improved Version */}
      <div>
        <h4 className="mb-2 text-sm font-semibold text-foreground">Improved Version</h4>
        <div className="whitespace-pre-wrap rounded-lg border border-primary/20 bg-primary-light/30 p-4 text-sm leading-relaxed text-text">
          {feedback.improvedVersion}
        </div>
        <div className="mt-2 flex justify-end">
          <SpeakButton text={feedback.improvedVersion} label="Read aloud" size="md" />
        </div>
      </div>
    </div>
  );
}
