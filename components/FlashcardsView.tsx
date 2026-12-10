'use client';

import { useState } from 'react';
import type { AccentToken, Flashcard, UiStrings } from '@/data/types';

export interface FlashcardsViewProps {
  cards: Flashcard[];
  accentVar: AccentToken;
  onComplete?: () => void;
  strings: UiStrings['flashcards'];
}

export default function FlashcardsView({
  cards,
  accentVar,
  onComplete,
  strings,
}: FlashcardsViewProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState<Record<string, boolean>>({});

  const current = cards[index];
  const masteredCount = Object.values(mastered).filter(Boolean).length;

  const markCard = (status: boolean) => {
    const nextMastered = { ...mastered, [current.id]: status };
    setMastered(nextMastered);

    const nextCount = Object.values(nextMastered).filter(Boolean).length;
    if (nextCount === cards.length && cards.length > 0) {
      onComplete?.();
    }

    setFlipped(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % cards.length);
    }, 120);
  };

  return (
    <div className="max-w-xl mx-auto py-2 space-y-5">
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
        <span>
          {index + 1} / {cards.length}
        </span>
        <span>
          {strings.mastered} {masteredCount} / {cards.length}
        </span>
      </div>

      {/* Subtle Progress Line */}
      <div className="w-full h-1 bg-[var(--border)] rounded-full overflow-hidden">
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${(masteredCount / cards.length) * 100}%`,
            backgroundColor: `var(--${accentVar})`,
          }}
        />
      </div>

      {/* 3D Flip Container */}
      <div
        onClick={() => setFlipped((f) => !f)}
        className="cursor-pointer select-none"
        style={{ perspective: '1000px' }}
      >
        <div
          className="relative w-full min-h-[240px] transition-transform duration-500"
          style={{
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 p-7 rounded-lg border border-[var(--border)] bg-[var(--card)] flex flex-col justify-between"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span className="uppercase tracking-wider font-medium">{current.tag}</span>
              <span>{strings.clickToFlip}</span>
            </div>
            <div className="text-center my-4">
              <h3 className="text-2xl font-bold text-[var(--text)] tracking-tight">
                {current.front}
              </h3>
            </div>
            <div className="text-center text-xs text-[var(--text-muted)]">
              {mastered[current.id] ? strings.markedAsKnown : strings.term}
            </div>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 p-7 rounded-lg border flex flex-col justify-between text-white"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              backgroundColor: `var(--${accentVar})`,
              borderColor: `var(--${accentVar})`,
            }}
          >
            <div className="flex items-center justify-between text-xs opacity-75">
              <span className="uppercase tracking-wider font-medium">{strings.definition}</span>
              <span>{strings.clickToFlipBack}</span>
            </div>
            <div className="text-center my-4">
              <p className="text-base leading-relaxed font-normal">{current.back}</p>
            </div>
            <div className="text-center text-xs opacity-75">{current.front}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => markCard(false)}
          className="py-2.5 px-4 rounded-md border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--surface-recessed)] text-sm font-medium text-[var(--text-secondary)] transition"
        >
          {strings.reviewAgain}
        </button>
        <button
          type="button"
          onClick={() => markCard(true)}
          className="py-2.5 px-4 rounded-md text-white text-sm font-medium transition hover:opacity-95"
          style={{ backgroundColor: `var(--${accentVar})` }}
        >
          {strings.gotIt}
        </button>
      </div>
    </div>
  );
}
