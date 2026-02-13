'use client';

import { useState } from 'react';

interface ScriptUploaderProps {
  onScriptParsed: (rawText: string) => void;
}

const SAMPLE_SCRIPT = `## Introduction
Good morning everyone. Today I want to talk about our Q4 performance and the strategic initiatives we have planned for the upcoming year. I believe we have a lot of exciting opportunities ahead.

## Key Results
In the fourth quarter, our revenue grew by 23% year over year. Customer satisfaction scores reached an all-time high of 92%. We successfully launched three new product features that our users have been requesting for months.

## Challenges
However, we also faced some challenges. Our customer acquisition cost increased by 15%, and we experienced longer sales cycles in the enterprise segment. We need to address these issues to maintain our growth trajectory.

## Next Steps
Moving forward, we plan to invest heavily in automation to reduce costs. We will also expand our presence in the European market and launch a partnership program. I want to make sure everyone is aligned on these priorities.`;

export default function ScriptUploader({ onScriptParsed }: ScriptUploaderProps) {
  const [text, setText] = useState('');

  const handleStart = () => {
    if (text.trim()) {
      onScriptParsed(text);
    }
  };

  const handleLoadSample = () => {
    setText(SAMPLE_SCRIPT);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-2xl font-bold text-foreground">Presentation Practice</h1>
        <p className="text-text-light">
          Paste your presentation script below. The app will split it into sections so you
          can practice delivering each one and get feedback.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">
            Your Presentation Script
          </label>
          <button
            onClick={handleLoadSample}
            className="text-xs font-medium text-primary hover:text-primary-hover"
          >
            Load sample script
          </button>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={
            'Paste your presentation script here...\n\nTip: Use "## Section Title" on a new line to define sections, or just separate paragraphs with blank lines.'
          }
          rows={14}
          className="mb-4 w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <button
          onClick={handleStart}
          disabled={!text.trim()}
          className="w-full rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          Start Practicing
        </button>
      </div>
    </div>
  );
}
