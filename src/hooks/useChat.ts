'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import { Message } from '@/services/types';
import { createAIService } from '@/services/ai-service';
import { useLocalStorage } from './useLocalStorage';

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Describe a feeling, situation, or idea in your own words, and I\'ll suggest more precise vocabulary and expressions to help you articulate it better.',
  timestamp: Date.now(),
};

export function useChat() {
  const {
    value: savedMessages,
    setValue: setSavedMessages,
    isHydrated,
  } = useLocalStorage<Message[]>('vocab-chat-messages', [WELCOME_MESSAGE]);

  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const aiService = useMemo(() => createAIService(), []);

  useEffect(() => {
    if (isHydrated) {
      setMessages(savedMessages.length > 0 ? savedMessages : [WELCOME_MESSAGE]);
    }
  }, [isHydrated, savedMessages]);

  const sendMessage = useCallback(
    async (text: string) => {
      const userMessage: Message = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: text,
        timestamp: Date.now(),
      };

      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      setIsLoading(true);

      try {
        const response = await aiService.getVocabSuggestions({
          userMessage: text,
          conversationHistory: updatedMessages,
        });

        const assistantMessage: Message = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: response.content,
          suggestions: response.suggestions,
          timestamp: Date.now(),
        };

        const finalMessages = [...updatedMessages, assistantMessage];
        setMessages(finalMessages);
        setSavedMessages(finalMessages);
      } catch (error) {
        console.error('Error getting vocab suggestions:', error);
        const errorMessage: Message = {
          id: `error-${Date.now()}`,
          role: 'assistant',
          content: 'Something went wrong. Please try again.',
          timestamp: Date.now(),
        };
        const finalMessages = [...updatedMessages, errorMessage];
        setMessages(finalMessages);
        setSavedMessages(finalMessages);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, aiService, setSavedMessages]
  );

  const clearChat = useCallback(() => {
    const fresh = [WELCOME_MESSAGE];
    setMessages(fresh);
    setSavedMessages(fresh);
  }, [setSavedMessages]);

  return { messages, isLoading, sendMessage, clearChat };
}
