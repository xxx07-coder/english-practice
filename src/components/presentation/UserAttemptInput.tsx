'use client';

import { useState } from 'react';
import MicButton from '@/components/shared/MicButton';

interface UserAttemptInputProps {
  onSubmit: (text: string) => void;
  isLoading: boolean;
}

export default function UserAttemptInput({ onSubmit, isLoading }: UserAttemptInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (text.trim() && !isLoading) {
      onSubmit(text.trim());
    }
  };

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-foreground">
        Your Delivery
      </label>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your delivery of this section from memory or with your own improvements..."
        rows={6}
        className="mb-3 w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        disabled={isLoading}
      />
      <div className="flex items-center gap-3">
        <MicButton
          onTranscript={(t) => setText((prev) => (prev ? prev + ' ' + t : t))}
          disabled={isLoading}
        />
        <span className="text-xs text-muted">Speak your delivery or type above</span>
      </div>
      <div className="mt-3">
        <button
          onClick={handleSubmit}
          disabled={!text.trim() || isLoading}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? 'Analyzing...' : 'Get Feedback'}
        </button>
      </div>
    </div>
  );
}
