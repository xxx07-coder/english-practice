'use client';

import { usePresentation } from '@/hooks/usePresentation';
import ScriptUploader from '@/components/presentation/ScriptUploader';
import SectionNavigator from '@/components/presentation/SectionNavigator';
import PracticePanel from '@/components/presentation/PracticePanel';

export default function PresentationPage() {
  const {
    sections,
    currentSectionIndex,
    feedback,
    isLoading,
    parseScript,
    submitAttempt,
    goToSection,
    resetPresentation,
  } = usePresentation();

  const currentSection = sections[currentSectionIndex];

  if (sections.length === 0) {
    return (
      <div className="px-4 py-12 sm:px-6">
        <ScriptUploader onScriptParsed={parseScript} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-foreground">Practice Mode</h1>
          <p className="text-sm text-text-light">
            {sections.filter((s) => s.status === 'reviewed').length} of {sections.length}{' '}
            sections reviewed
          </p>
        </div>
        <button
          onClick={resetPresentation}
          className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-text-light transition-colors hover:bg-surface-alt hover:text-foreground"
        >
          Start Over
        </button>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <SectionNavigator
          sections={sections}
          currentIndex={currentSectionIndex}
          onSelect={goToSection}
        />
        {currentSection && (
          <PracticePanel
            section={currentSection}
            feedback={feedback[currentSection.id]}
            onSubmitAttempt={(text) => submitAttempt(currentSection.id, text)}
            isLoading={isLoading}
          />
        )}
      </div>
    </div>
  );
}
