'use client';

import { useState, useCallback, KeyboardEvent } from 'react';
import MicButton from '@/components/shared/MicButton';

interface ChatInputProps {
  onSend: (text: string) => void;
  isLoading: boolean;
}

export default function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const [text, setText] = useState('');

  const handleSend = useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setText('');
  }, [text, isLoading, onSend]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  return (
    <div className="border-t border-border bg-surface px-4 py-4">
      <div className="mx-auto flex max-w-3xl gap-3">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe a feeling or situation in your own words..."
          rows={2}
          className="flex-1 resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          disabled={isLoading}
        />
        <MicButton
          onTranscript={(t) => setText((prev) => (prev ? prev + ' ' + t : t))}
          disabled={isLoading}
          className="self-end"
        />
        <button
          onClick={handleSend}
          disabled={!text.trim() || isLoading}
          className="shrink-0 self-end rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          Send
        </button>
      </div>
      <p className="mx-auto mt-2 max-w-3xl text-xs text-muted">
        Press Cmd+Enter or Ctrl+Enter to send
      </p>
    </div>
  );
}
