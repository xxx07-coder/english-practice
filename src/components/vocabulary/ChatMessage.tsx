import { Message } from '@/services/types';
import { cn } from '@/lib/utils';
import SuggestionCard from './SuggestionCard';
import SpeakButton from '@/components/shared/SpeakButton';

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={cn(
        'animate-fade-in flex gap-3',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      <div
        className={cn(
          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium',
          isUser ? 'bg-primary text-white' : 'bg-surface-alt text-primary'
        )}
      >
        {isUser ? 'You' : 'AI'}
      </div>
      <div
        className={cn(
          'max-w-[80%] space-y-3',
          isUser ? 'items-end' : 'items-start'
        )}
      >
        <div
          className={cn(
            'rounded-2xl px-4 py-3 text-sm leading-relaxed',
            isUser
              ? 'bg-primary text-white rounded-tr-sm'
              : 'bg-surface border border-border text-text rounded-tl-sm'
          )}
        >
          {message.content}
          {!isUser && (
            <div className="mt-2 flex justify-end border-t border-border/50 pt-2">
              <SpeakButton text={message.content} label="Read aloud" size="md" />
            </div>
          )}
        </div>
        {message.suggestions && message.suggestions.length > 0 && (
          <div className="space-y-2">
            {message.suggestions.map((suggestion, i) => (
              <SuggestionCard key={i} suggestion={suggestion} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
