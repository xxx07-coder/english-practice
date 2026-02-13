'use client';

import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';
import { cn } from '@/lib/utils';

interface SpeakButtonProps {
  text: string;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export default function SpeakButton({
  text,
  label,
  size = 'md',
  className,
}: SpeakButtonProps) {
  const { isSupported, isSpeaking, speak, stop } = useSpeechSynthesis();

  if (!isSupported) return null;

  const handleClick = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(text);
    }
  };

  const iconSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <button
      onClick={handleClick}
      title={isSpeaking ? 'Stop reading' : 'Read aloud'}
      className={cn(
        'inline-flex items-center gap-1.5 transition-colors',
        size === 'sm'
          ? 'rounded p-0.5'
          : 'rounded-lg px-2.5 py-1.5 text-xs font-medium',
        isSpeaking
          ? 'text-primary animate-speaker-pulse'
          : 'text-muted hover:text-primary',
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
        className={iconSize}
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
      {label && <span>{isSpeaking ? 'Stop' : label}</span>}
    </button>
  );
}
