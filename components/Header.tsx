'use client';

import { Moon, Sun } from 'lucide-react';
import type { LanguageCode, UiStrings } from '@/data/types';

export interface HeaderProps {
  moduleTitle?: string;
  dark: boolean;
  lang: LanguageCode;
  onToggleDark: () => void;
  onChangeLang: (lang: LanguageCode) => void;
  onGoHome: () => void;
  strings: UiStrings['header'];
}

const LANGUAGES: LanguageCode[] = ['en', 'sk'];

export default function Header({
  moduleTitle,
  dark,
  lang,
  onToggleDark,
  onChangeLang,
  onGoHome,
  strings,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[var(--card)] border-b border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm">
          <button
            type="button"
            onClick={onGoHome}
            className="font-bold tracking-tight text-[var(--text)] hover:opacity-80"
          >
            {strings.brand}
          </button>
          {moduleTitle && (
            <>
              <span className="text-[var(--text-muted)]">/</span>
              <span className="text-[var(--text-secondary)] font-medium">{moduleTitle}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs">
          {/* Paper / Dark Toggle */}
          <button
            type="button"
            onClick={onToggleDark}
            className="px-2.5 py-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-recessed)] text-[var(--text-secondary)] hover:text-[var(--text)] flex items-center gap-1.5 transition"
            title={strings.toggleThemeTitle}
          >
            {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{dark ? strings.themePaper : strings.themeDark}</span>
          </button>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label={strings.languageSwitchLabel}
            className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface-recessed)] p-0.5 font-mono"
          >
            {LANGUAGES.map((code) => {
              const isActive = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-pressed={isActive}
                  className={`px-2 py-1 rounded text-xs transition ${
                    isActive
                      ? 'bg-[var(--card)] text-[var(--text)] border border-[var(--border)] font-semibold'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)] border border-transparent'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
