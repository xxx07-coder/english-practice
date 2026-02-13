'use client';

import { useState } from 'react';
import { Section, PresentationFeedback } from '@/services/types';
import UserAttemptInput from './UserAttemptInput';
import FeedbackDisplay from './FeedbackDisplay';
import SpeakButton from '@/components/shared/SpeakButton';

interface PracticePanelProps {
  section: Section;
  feedback: PresentationFeedback | undefined;
  onSubmitAttempt: (text: string) => void;
  isLoading: boolean;
}

export default function PracticePanel({
  section,
  feedback,
  onSubmitAttempt,
  isLoading,
}: PracticePanelProps) {
  const [showOriginal, setShowOriginal] = useState(true);

  return (
    <div className="min-w-0 flex-1">
      <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="mb-1 text-xl font-semibold text-foreground">{section.title}</h2>
          <p className="text-sm text-text-light">
            Read the original text, then try delivering it in your own words below.
          </p>
        </div>

        {/* Original Script */}
        <div className="mb-6">
          <button
            onClick={() => setShowOriginal(!showOriginal)}
            className="mb-2 flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover"
          >
            <span className="text-xs">{showOriginal ? '▼' : '▶'}</span>
            {showOriginal ? 'Hide' : 'Show'} Original Script
          </button>
          {showOriginal && (
            <div className="animate-fade-in rounded-lg border border-border bg-surface-alt p-4">
              <p className="text-sm leading-relaxed text-text">{section.originalText}</p>
              <div className="mt-3 flex justify-end border-t border-border/50 pt-2">
                <SpeakButton text={section.originalText} label="Read aloud" size="md" />
              </div>
            </div>
          )}
        </div>

        {/* User Attempt */}
        <div className="mb-6">
          <UserAttemptInput onSubmit={onSubmitAttempt} isLoading={isLoading} />
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center gap-3 rounded-lg border border-border bg-surface-alt p-4">
            <div className="flex gap-1.5">
              <span className="animate-dot-1 h-2 w-2 rounded-full bg-muted" />
              <span className="animate-dot-2 h-2 w-2 rounded-full bg-muted" />
              <span className="animate-dot-3 h-2 w-2 rounded-full bg-muted" />
            </div>
            <span className="text-sm text-text-light">Analyzing your delivery...</span>
          </div>
        )}

        {/* Feedback */}
        {feedback && !isLoading && <FeedbackDisplay feedback={feedback} />}
      </div>
    </div>
  );
}
