'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import type { AccentToken, AlgorithmIntro } from '@/data/types';

export interface ExploreIntroProps {
  title: string;
  intro: AlgorithmIntro;
  accentVar: AccentToken;
  open: boolean;
  onToggle: () => void;
}

export default function ExploreIntro({
  title,
  intro,
  accentVar,
  open,
  onToggle,
}: ExploreIntroProps) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text)]"
      >
        <span>{title}</span>
        {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {open && (
        <div className="px-5 pb-5 pt-2 border-t border-[var(--border)] grid grid-cols-1 md:grid-cols-12 gap-5 text-sm">
          <div className="md:col-span-5 space-y-2.5">
            <p className="text-[var(--text)] leading-relaxed">{intro.idea}</p>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{intro.realWorld}</p>
          </div>
          <div className="md:col-span-7">
            <ol className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
              {intro.steps.map((step, i) => (
                <li key={i} className="flex gap-2.5">
                  <span
                    className="font-mono font-bold shrink-0"
                    style={{ color: `var(--${accentVar})` }}
                  >
                    {i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
