'use client';

import { useEffect, useRef } from 'react';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { cn } from '@/lib/utils';

interface MicButtonProps {
  onTranscript: (text: string) => void;
  disabled?: boolean;
  className?: string;
}

export default function MicButton({
  onTranscript,
  disabled = false,
  className,
}: MicButtonProps) {
  const {
    isSupported,
    isListening,
    transcript,
    error,
    toggleListening,
    reset,
  } = useSpeechRecognition();

  const prevTranscriptRef = useRef('');

  // When transcript updates with new content, pass it to parent
  useEffect(() => {
    if (transcript && transcript !== prevTranscriptRef.current) {
      prevTranscriptRef.current = transcript;
      onTranscript(transcript);
    }
  }, [transcript, onTranscript]);

  // Reset when toggling off
  useEffect(() => {
    if (!isListening && prevTranscriptRef.current) {
      prevTranscriptRef.current = '';
      reset();
    }
  }, [isListening, reset]);

  if (!isSupported) return null;

  return (
    <button
      onClick={toggleListening}
      disabled={disabled}
      title={
        error
          ? error
          : isListening
          ? 'Stop recording'
          : 'Click to speak'
      }
      className={cn(
        'shrink-0 rounded-xl p-3 transition-colors',
        isListening
          ? 'bg-error text-white animate-pulse-ring'
          : error
          ? 'bg-surface-alt text-error'
          : 'bg-surface-alt text-primary hover:bg-primary-light',
        disabled && 'cursor-not-allowed opacity-50',
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" x2="12" y1="19" y2="22" />
      </svg>
    </button>
  );
}
