'use client';

import { useMemo, useState } from 'react';
import type { UiStrings } from '@/data/types';
import { computeRLE, RLE_PRESETS, type RLEPresetKey } from '@/lib/algorithms';
import { formatMessage } from '@/lib/format';

export interface RLEModelProps {
  strings: UiStrings['rle'];
}

const PRESET_KEYS: RLEPresetKey[] = ['letterA', 'smiley', 'stripes', 'checker', 'clear'];

export default function RLEModel({ strings }: RLEModelProps) {
  const [grid, setGrid] = useState<number[]>(RLE_PRESETS.letterA);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawValue, setDrawValue] = useState<number>(1);

  const runs = useMemo(() => computeRLE(grid), [grid]);
  const tokens = useMemo(
    () => runs.flatMap(({ bit, count }) => {
      const parts = [];
      while (count > 15) {
        parts.push({ bit, count: 15 });
        count -= 15;
      }
      parts.push({ bit, count });
      return parts;
    }),
    [runs]
  );
  const originalBits = 64;
  const compressedBits = tokens.length * 5; // 4-bit count + 1-bit value
  const diffPercent = Math.round(((originalBits - compressedBits) / originalBits) * 100);
  const isLarger = compressedBits > originalBits;

  const handleCellDown = (idx: number) => {
    const nextVal = grid[idx] === 1 ? 0 : 1;
    setDrawValue(nextVal);
    setIsDrawing(true);
    setGrid((prev) => prev.map((v, i) => (i === idx ? nextVal : v)));
  };

  const handleCellEnter = (idx: number) => {
    if (!isDrawing) return;
    setGrid((prev) => prev.map((v, i) => (i === idx ? drawValue : v)));
  };

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      onMouseUp={() => setIsDrawing(false)}
      onMouseLeave={() => setIsDrawing(false)}
    >
      {/* Left: 8x8 Pixel Grid */}
      <div className="lg:col-span-5 p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-recessed)] flex flex-col items-center">
        <div className="flex items-center justify-between w-full mb-3 text-xs text-[var(--text-muted)]">
          <span className="font-medium uppercase tracking-wider">{strings.bitmapTitle}</span>
          <span className="font-mono">{strings.bitmapLegend}</span>
        </div>

        <div className="grid grid-cols-8 gap-1 p-1.5 rounded-md border border-[var(--border)] bg-[var(--border)] select-none">
          {grid.map((val, idx) => (
            <button
              key={idx}
              type="button"
              onMouseDown={() => handleCellDown(idx)}
              onMouseEnter={() => handleCellEnter(idx)}
              className={`w-8 h-8 rounded-[3px] font-mono text-xs font-semibold transition-colors ${
                val === 1
                  ? 'bg-[#1E1F22] text-[#E4E2DC]'
                  : 'bg-[var(--card)] text-[var(--text-muted)] hover:bg-[var(--comp-tint)]'
              }`}
            >
              {val}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-1.5 mt-4">
          {PRESET_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setGrid(RLE_PRESETS[key])}
              className="px-2.5 py-1 text-xs rounded-md border border-[var(--border)] bg-[var(--card)] hover:border-[var(--comp)] text-[var(--text-secondary)] hover:text-[var(--text)] transition"
            >
              {strings.presets[key]}
            </button>
          ))}
        </div>
      </div>

      {/* Right: Stream, Tokens & Comparison */}
      <div className="lg:col-span-7 space-y-4">
        <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-recessed)]">
          <div className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
            {strings.rawBitstream}
          </div>
          <div className="font-mono text-xs sm:text-sm tracking-wider text-[var(--text-secondary)] break-all leading-relaxed">
            {grid.join('')}
          </div>
        </div>

        <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--card)]">
          <div className="flex items-center justify-between mb-2 text-xs">
            <span className="font-medium uppercase tracking-wider text-[var(--comp)]">
              {formatMessage(strings.rleTokensHeader, { count: tokens.length })}
            </span>
            <span className="font-mono text-[var(--text-muted)]">{strings.countByBit}</span>
          </div>
          <p className="text-xs text-[var(--text-muted)] mb-2">{strings.formatNote}</p>
          <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
            {tokens.map((run, idx) => (
              <span
                key={idx}
                className={`px-2 py-0.5 rounded font-mono text-xs font-semibold border ${
                  run.bit === 1
                    ? 'bg-[#1E1F22] text-[#E4E2DC] border-[#1E1F22]'
                    : 'bg-[var(--comp-tint)] text-[var(--text)] border-[var(--border)]'
                }`}
              >
                {run.count}×{run.bit}
              </span>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-recessed)] space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium uppercase tracking-wider text-[var(--text-secondary)]">
              {strings.sizeComparison}
            </span>
            <span
              className={`font-mono font-bold ${
                isLarger ? 'text-[var(--error)]' : 'text-[var(--comp)]'
              }`}
            >
              {isLarger
                ? `+${Math.abs(diffPercent)}% ${strings.expansion}`
                : `${diffPercent}% ${strings.saved}`}
            </span>
          </div>

          <div className="space-y-2 text-xs font-mono">
            <div>
              <div className="flex justify-between text-[var(--text-muted)] mb-1">
                <span>{strings.original}</span>
                <span>
                  {originalBits} {strings.bitsUnit}
                </span>
              </div>
              <div className="w-full h-2 bg-[var(--border)] rounded-sm overflow-hidden">
                <div className="h-full bg-[var(--text-muted)] w-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[var(--text)] font-semibold mb-1">
                <span>
                  {strings.rlePrefix} ({tokens.length} {strings.bitsPerTokenSuffix})
                </span>
                <span>
                  {compressedBits} {strings.bitsUnit}
                </span>
              </div>
              <div className="w-full h-2 bg-[var(--border)] rounded-sm overflow-hidden">
                <div
                  className="h-full transition-all duration-200"
                  style={{
                    width: `${Math.min(100, (compressedBits / originalBits) * 100)}%`,
                    backgroundColor: isLarger ? 'var(--error)' : 'var(--comp)',
                  }}
                />
              </div>
            </div>
          </div>

          {isLarger && <p className="text-xs text-[var(--error)]">{strings.expansionNote}</p>}
        </div>
      </div>
    </div>
  );
}
