'use client';

import { useMemo, useState } from 'react';
import type { UiStrings } from '@/data/types';
import { ALPHABET, vigenereTransform } from '@/lib/algorithms';

export interface VigenereModelProps {
  compact?: boolean;
  strings: UiStrings['vigenere'];
}

export default function VigenereModel({ compact = false, strings }: VigenereModelProps) {
  const [plaintext, setPlaintext] = useState('ATTACK AT DAWN');
  const [keyword, setKeyword] = useState('KEY');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const mapped = useMemo(() => vigenereTransform(plaintext, keyword), [plaintext, keyword]);
  const cipherOutput = mapped.map((m) => m.out).join('');

  const activeItem =
    mapped[selectedIdx] && mapped[selectedIdx].pIdx !== -1
      ? mapped[selectedIdx]
      : mapped.find((m) => m.pIdx !== -1) || {
          pIdx: -1,
          kIdx: -1,
          char: '',
          keyChar: '',
          out: '',
        };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-7">
          <label className="block text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
            {strings.plaintextLabel}
          </label>
          <input
            type="text"
            maxLength={24}
            value={plaintext}
            onChange={(e) => {
              setPlaintext(e.target.value);
              setSelectedIdx(0);
            }}
            className="w-full px-3.5 py-2 rounded-md border border-[var(--border)] bg-[var(--surface-recessed)] focus:bg-[var(--card)] focus:border-[var(--enc)] outline-none font-mono text-sm uppercase tracking-wider text-[var(--text)]"
          />
        </div>
        <div className="md:col-span-5">
          <label className="block text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
            {strings.keywordLabel}
          </label>
          <input
            type="text"
            maxLength={12}
            value={keyword}
            onChange={(e) => setKeyword(e.target.value.replace(/[^a-zA-Z]/g, ''))}
            placeholder={strings.keywordPlaceholder}
            className="w-full px-3.5 py-2 rounded-md border border-[var(--border)] bg-[var(--enc-tint)] focus:border-[var(--enc)] outline-none font-mono text-sm font-bold uppercase tracking-wider text-[var(--enc)]"
          />
        </div>
      </div>

      {/* 3-Row Breakdown */}
      <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-recessed)]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
          <span className="font-medium uppercase tracking-wider text-[var(--text-muted)]">
            {strings.breakdownLabel}
          </span>
          {activeItem.pIdx !== -1 && (
            <span className="font-mono font-semibold text-[var(--enc)]">
              {strings.colPrefix} {activeItem.char} + {strings.rowPrefix} {activeItem.keyChar} (+
              {activeItem.kIdx}) = {activeItem.out}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {mapped.map((item, idx) => {
            const isLetter = item.pIdx !== -1;
            const isSelected = isLetter && idx === selectedIdx;
            return (
              <button
                key={idx}
                type="button"
                disabled={!isLetter}
                onClick={() => isLetter && setSelectedIdx(idx)}
                className={`flex flex-col items-center px-2 py-1 rounded-md border font-mono text-xs transition ${
                  !isLetter
                    ? 'border-transparent text-[var(--text-muted)] cursor-default'
                    : isSelected
                    ? 'bg-[var(--enc)] border-[var(--enc)] text-white'
                    : 'bg-[var(--card)] border-[var(--border)] text-[var(--text)] hover:border-[var(--enc)]'
                }`}
              >
                <span className={isSelected ? 'opacity-75' : 'text-[var(--text-muted)]'}>
                  {item.char === ' ' ? '␣' : item.char}
                </span>
                <span
                  className={`font-semibold my-0.5 ${
                    isSelected ? 'text-amber-200' : 'text-[var(--enc)]'
                  }`}
                >
                  {item.keyChar || '·'}
                </span>
                <span className="font-bold">{item.out === ' ' ? '␣' : item.out}</span>
              </button>
            );
          })}
        </div>

        {!compact && (
          <div className="mt-3 pt-2.5 border-t border-[var(--border)] flex flex-wrap justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span>{strings.rowsHint}</span>
            <span className="font-mono font-semibold text-[var(--text)]">
              {strings.resultLabel} {cipherOutput}
            </span>
          </div>
        )}
      </div>

      {/* Compact 26x26 Tabula Recta */}
      <div className="p-3 sm:p-4 rounded-lg border border-[var(--border)] bg-[var(--card)] overflow-x-auto">
        <div className="flex items-center justify-between mb-2 text-xs text-[var(--text-muted)]">
          <span className="font-medium uppercase tracking-wider">{strings.tabulaRectaTitle}</span>
          <span>{strings.tabulaRectaLegend}</span>
        </div>

        <table className="border-collapse font-mono text-[10px] sm:text-[11px] select-none mx-auto">
          <thead>
            <tr>
              <th className="w-6 h-6 bg-[var(--surface-recessed)] text-[var(--text-muted)] border border-[var(--border)]">
                +
              </th>
              {ALPHABET.map((colChar, cIdx) => {
                const isColActive = cIdx === activeItem.pIdx;
                return (
                  <th
                    key={colChar}
                    className={`w-6 h-6 border border-[var(--border)] font-semibold ${
                      isColActive
                        ? 'bg-[var(--text)] text-[var(--card)]'
                        : 'bg-[var(--surface-recessed)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {colChar}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {ALPHABET.map((rowChar, rIdx) => {
              const isRowActive = rIdx === activeItem.kIdx;
              return (
                <tr key={rowChar}>
                  <th
                    className={`w-6 h-6 border border-[var(--border)] font-semibold ${
                      isRowActive
                        ? 'bg-[var(--enc)] text-white'
                        : 'bg-[var(--surface-recessed)] text-[var(--enc)]'
                    }`}
                  >
                    {rowChar}
                  </th>
                  {ALPHABET.map((_, cIdx) => {
                    const cellChar = ALPHABET[(rIdx + cIdx) % 26];
                    const isColActive = cIdx === activeItem.pIdx;
                    const isIntersection = isRowActive && isColActive;
                    return (
                      <td
                        key={cIdx}
                        className={`w-6 h-6 text-center border border-[var(--border)]/50 ${
                          isIntersection
                            ? 'bg-[var(--enc)] text-white font-bold'
                            : isRowActive || isColActive
                            ? 'bg-[var(--enc-tint)] text-[var(--text)] font-medium'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {cellChar}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
