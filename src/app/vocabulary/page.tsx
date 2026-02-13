'use client';

import { useChat } from '@/hooks/useChat';
import ChatWindow from '@/components/vocabulary/ChatWindow';
import ChatInput from '@/components/vocabulary/ChatInput';

export default function VocabularyPage() {
  const { messages, isLoading, sendMessage, clearChat } = useChat();

  return (
    <div className="flex h-[calc(100vh-64px)] flex-col">
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3 sm:px-6">
        <div>
          <h1 className="text-lg font-semibold text-foreground">Vocabulary Coach</h1>
          <p className="text-sm text-text-light">
            Describe what you feel or mean — get better words for it
          </p>
        </div>
        <button
          onClick={clearChat}
          className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-text-light transition-colors hover:bg-surface-alt hover:text-foreground"
        >
          Clear Chat
        </button>
      </div>
      <ChatWindow messages={messages} isLoading={isLoading} />
      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  );
}
