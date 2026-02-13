'use client';

import { Section } from '@/services/types';
import { cn } from '@/lib/utils';

interface SectionNavigatorProps {
  sections: Section[];
  currentIndex: number;
  onSelect: (index: number) => void;
}

export default function SectionNavigator({
  sections,
  currentIndex,
  onSelect,
}: SectionNavigatorProps) {
  return (
    <div className="w-full shrink-0 lg:w-64">
      <div className="rounded-xl border border-border bg-surface p-4 shadow-sm">
        <h3 className="mb-3 text-sm font-semibold text-foreground">Sections</h3>
        <div className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-x-visible">
          {sections.map((section, index) => (
            <button
              key={section.id}
              onClick={() => onSelect(index)}
              className={cn(
                'flex min-w-[120px] items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors lg:min-w-0 lg:w-full',
                index === currentIndex
                  ? 'bg-primary-light text-primary font-medium'
                  : 'text-text-light hover:bg-surface-alt hover:text-foreground'
              )}
            >
              <span
                className={cn(
                  'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-medium',
                  section.status === 'reviewed'
                    ? 'bg-success text-white'
                    : section.status === 'attempted'
                    ? 'bg-warning text-white'
                    : index === currentIndex
                    ? 'bg-primary text-white'
                    : 'bg-surface-alt text-muted'
                )}
              >
                {section.status === 'reviewed' ? '✓' : index + 1}
              </span>
              <span className="truncate">{section.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
