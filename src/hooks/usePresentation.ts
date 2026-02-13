'use client';

import { useState, useCallback, useMemo } from 'react';
import { Section, PresentationFeedback } from '@/services/types';
import { createAIService } from '@/services/ai-service';

export function usePresentation() {
  const [sections, setSections] = useState<Section[]>([]);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [feedback, setFeedback] = useState<Record<string, PresentationFeedback>>({});
  const [isLoading, setIsLoading] = useState(false);
  const aiService = useMemo(() => createAIService(), []);

  const parseScript = useCallback((rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    // Try to split by markdown headings first
    const headingPattern = /^##\s+(.+)$/gm;
    const headings = [...trimmed.matchAll(headingPattern)];

    let parsed: Section[];

    if (headings.length >= 2) {
      // Split by headings
      parsed = headings.map((match, index) => {
        const start = match.index! + match[0].length;
        const end =
          index < headings.length - 1 ? headings[index + 1].index! : trimmed.length;
        const text = trimmed.slice(start, end).trim();
        return {
          id: `section-${index}`,
          title: match[1].trim(),
          originalText: text,
          status: 'pending' as const,
        };
      });
    } else {
      // Split by double newlines
      const paragraphs = trimmed
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter((p) => p.length > 0);

      parsed = paragraphs.map((text, index) => ({
        id: `section-${index}`,
        title: `Section ${index + 1}`,
        originalText: text,
        status: 'pending' as const,
      }));
    }

    setSections(parsed);
    setCurrentSectionIndex(0);
    setFeedback({});
  }, []);

  const submitAttempt = useCallback(
    async (sectionId: string, attemptText: string) => {
      const section = sections.find((s) => s.id === sectionId);
      if (!section) return;

      setIsLoading(true);

      try {
        const result = await aiService.getPresentationFeedback({
          originalText: section.originalText,
          userAttempt: attemptText,
          sectionTitle: section.title,
        });

        setFeedback((prev) => ({ ...prev, [sectionId]: result }));
        setSections((prev) =>
          prev.map((s) => (s.id === sectionId ? { ...s, status: 'reviewed' } : s))
        );
      } catch (error) {
        console.error('Error getting presentation feedback:', error);
      } finally {
        setIsLoading(false);
      }
    },
    [sections, aiService]
  );

  const goToSection = useCallback(
    (index: number) => {
      if (index >= 0 && index < sections.length) {
        setCurrentSectionIndex(index);
      }
    },
    [sections.length]
  );

  const resetPresentation = useCallback(() => {
    setSections([]);
    setCurrentSectionIndex(0);
    setFeedback({});
  }, []);

  return {
    sections,
    currentSectionIndex,
    feedback,
    isLoading,
    parseScript,
    submitAttempt,
    goToSection,
    resetPresentation,
  };
}
