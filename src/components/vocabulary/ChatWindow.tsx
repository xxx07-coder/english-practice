'use client';

import { useEffect, useRef } from 'react';
import { Message } from '@/services/types';
import ChatMessage from './ChatMessage';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
}

export default function ChatWindow({ messages, isLoading }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      <div className="mx-auto max-w-3xl space-y-6">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-alt text-sm font-medium text-primary">
              AI
            </div>
            <div className="rounded-2xl rounded-tl-sm border border-border bg-surface px-4 py-3">
              <div className="flex gap-1.5">
                <span className="animate-dot-1 h-2 w-2 rounded-full bg-muted" />
                <span className="animate-dot-2 h-2 w-2 rounded-full bg-muted" />
                <span className="animate-dot-3 h-2 w-2 rounded-full bg-muted" />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
