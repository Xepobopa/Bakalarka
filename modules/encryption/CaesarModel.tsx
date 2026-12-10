'use client';

import { useMemo, useState } from 'react';
import type { UiStrings } from '@/data/types';
import { ALPHABET, caesarTransform } from '@/lib/algorithms';

export interface CaesarModelProps {
  initialShift?: number;
  initialText?: string;
  compact?: boolean;
  dark: boolean;
  strings: UiStrings['caesar'];
}

function roundCoord(value: number): number {
  return Math.round(value * 100) / 100;
}

export default function CaesarModel({
  initialShift = 3,
  initialText = 'HELLO WORLD',
  compact = false,
  dark,
  strings,
}: CaesarModelProps) {
  const [shift, setShift] = useState(initialShift);
  const [text, setText] = useState(initialText);
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [activeLetterIdx, setActiveLetterIdx] = useState(0);

  const upperText = text.toUpperCase();
  const outputText = useMemo(
    () => caesarTransform(upperText, shift, mode === 'decrypt'),
    [upperText, shift, mode]
  );

  const activeInputChar = upperText[activeLetterIdx] || '';
  const activeOutputChar = outputText[activeLetterIdx] || '';
  const activeOuterIdx = ALPHABET.indexOf(
    mode === 'encrypt' ? activeInputChar : activeOutputChar
  );
  const activeInnerIdx = ALPHABET.indexOf(
    mode === 'encrypt' ? activeOutputChar : activeInputChar
  );

  const size = compact ? 280 : 340;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = compact ? 120 : 146;
  const midR = compact ? 88 : 108;
  const innerR = compact ? 58 : 72;

  const wheelOuterFill = dark ? '#242629' : '#F5F3EE';
  const wheelInnerFill = dark ? '#1F2A36' : '#DDE5EE';
  const wheelStroke = dark ? '#3D4147' : '#CFCAC0';
  const accentStroke = dark ? '#5A7EA6' : '#2C4A6E';
  const textPrimary = dark ? '#E4E2DC' : '#1E1F22';
  const textAccent = dark ? '#9BBCE0' : '#2C4A6E';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: SVG Wheel */}
      <div className="lg:col-span-6 flex flex-col items-center p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-recessed)]">
        <div className="flex items-center justify-between w-full mb-2 text-xs text-[var(--text-muted)]">
          <span className="font-medium uppercase tracking-wider">{strings.wheelTitle}</span>
          <div className="flex items-center gap-3">
            <span>{strings.outerPlain}</span>
            <span className="font-medium text-[var(--enc)]">{strings.innerCipher}</span>
          </div>
        </div>

        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="select-none max-w-full h-auto"
        >
          <circle
            cx={cx}
            cy={cy}
            r={outerR}
            fill={wheelOuterFill}
            stroke={wheelStroke}
            strokeWidth="1.5"
          />
          <circle
            cx={cx}
            cy={cy}
            r={midR}
            fill={wheelInnerFill}
            stroke={accentStroke}
            strokeWidth="1.5"
          />
          <circle
            cx={cx}
            cy={cy}
            r={innerR - 12}
            fill={wheelOuterFill}
            stroke={wheelStroke}
            strokeWidth="1"
          />

          {/* Outer Fixed Ring */}
          {ALPHABET.map((letter, i) => {
            const angleDeg = (i * 360) / 26 - 90;
            const angleRad = (angleDeg * Math.PI) / 180;
            const spokeRad = (((i - 0.5) * 360) / 26 - 90) * (Math.PI / 180);
            const labelR = (outerR + midR) / 2;
            const lx = roundCoord(cx + labelR * Math.cos(angleRad));
            const ly = roundCoord(cy + labelR * Math.sin(angleRad));
            const isHighlighted = i === activeOuterIdx;

            return (
              <g key={`outer-${letter}`}>
                <line
                  x1={roundCoord(cx + midR * Math.cos(spokeRad))}
                  y1={roundCoord(cy + midR * Math.sin(spokeRad))}
                  x2={roundCoord(cx + outerR * Math.cos(spokeRad))}
                  y2={roundCoord(cy + outerR * Math.sin(spokeRad))}
                  stroke={wheelStroke}
                  strokeWidth="0.75"
                />
                {isHighlighted && (
                  <circle cx={lx} cy={ly} r={compact ? 11 : 13} fill={textPrimary} />
                )}
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono font-semibold"
                  fontSize={compact ? 11 : 12.5}
                  fill={isHighlighted ? wheelOuterFill : textPrimary}
                >
                  {letter}
                </text>
              </g>
            );
          })}

          {/* Inner Rotating Ring */}
          <g
            style={{
              transform: `rotate(${-(shift * 360) / 26}deg)`,
              transformOrigin: `${cx}px ${cy}px`,
              transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {ALPHABET.map((letter, i) => {
              const angleDeg = (i * 360) / 26 - 90;
              const angleRad = (angleDeg * Math.PI) / 180;
              const spokeRad = (((i - 0.5) * 360) / 26 - 90) * (Math.PI / 180);
              const labelR = (midR + (innerR - 12)) / 2;
              const lx = roundCoord(cx + labelR * Math.cos(angleRad));
              const ly = roundCoord(cy + labelR * Math.sin(angleRad));
              const isHighlighted = i === activeInnerIdx;

              return (
                <g key={`inner-${letter}`}>
                  <line
                    x1={roundCoord(cx + (innerR - 12) * Math.cos(spokeRad))}
                    y1={roundCoord(cy + (innerR - 12) * Math.sin(spokeRad))}
                    x2={roundCoord(cx + midR * Math.cos(spokeRad))}
                    y2={roundCoord(cy + midR * Math.sin(spokeRad))}
                    stroke={accentStroke}
                    strokeOpacity="0.3"
                    strokeWidth="0.75"
                  />
                  {isHighlighted && (
                    <circle cx={lx} cy={ly} r={compact ? 10 : 12} fill={accentStroke} />
                  )}
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    dominantBaseline="central"
                    transform={`rotate(${roundCoord((shift * 360) / 26)}, ${lx}, ${ly})`}
                    className="font-mono font-semibold"
                    fontSize={compact ? 10.5 : 12}
                    fill={isHighlighted ? '#FFFFFF' : textAccent}
                  >
                    {letter}
                  </text>
                </g>
              );
            })}
          </g>

          <text
            x={cx}
            y={cy - 7}
            textAnchor="middle"
            className="font-sans uppercase"
            fontSize="9"
            fill={dark ? '#8E9096' : '#7A7C82'}
          >
            {strings.shiftLabel}
          </text>
          <text
            x={cx}
            y={cy + 12}
            textAnchor="middle"
            className="font-mono font-bold"
            fontSize="19"
            fill={textAccent}
          >
            {shift}
          </text>
        </svg>

        {/* Shift Slider */}
        <div className="w-full max-w-xs mt-3 space-y-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShift((s) => (s - 1 + 26) % 26)}
              className="px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--canvas)] font-mono text-xs font-semibold text-[var(--text)]"
            >
              -1
            </button>
            <input
              type="range"
              min="0"
              max="25"
              value={shift}
              onChange={(e) => setShift(Number(e.target.value))}
              className="w-full cursor-pointer accent-[var(--enc)]"
            />
            <button
              type="button"
              onClick={() => setShift((s) => (s + 1) % 26)}
              className="px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--canvas)] font-mono text-xs font-semibold text-[var(--text)]"
            >
              +1
            </button>
          </div>
          <div className="text-center font-mono text-xs text-[var(--text-muted)]">
            A → {ALPHABET[shift]} &nbsp;·&nbsp; B → {ALPHABET[(shift + 1) % 26]} &nbsp;·&nbsp; Z →{' '}
            {ALPHABET[(25 + shift) % 26]}
          </div>
        </div>
      </div>

      {/* Right: Mode, Input & Character Strip */}
      <div className="lg:col-span-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <label className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            {mode === 'encrypt' ? strings.plaintextInput : strings.ciphertextInput}
          </label>
          <div className="inline-flex rounded-md border border-[var(--border)] bg-[var(--surface-recessed)] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setMode('encrypt')}
              className={`px-3 py-1 rounded font-medium transition ${
                mode === 'encrypt'
                  ? 'bg-[var(--card)] text-[var(--text)] border border-[var(--border)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {strings.encrypt}
            </button>
            <button
              type="button"
              onClick={() => setMode('decrypt')}
              className={`px-3 py-1 rounded font-medium transition ${
                mode === 'decrypt'
                  ? 'bg-[var(--card)] text-[var(--text)] border border-[var(--border)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {strings.decrypt}
            </button>
          </div>
        </div>

        <input
          type="text"
          maxLength={28}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setActiveLetterIdx(0);
          }}
          placeholder={strings.inputPlaceholder}
          className="w-full px-3.5 py-2 rounded-md border border-[var(--border)] bg-[var(--surface-recessed)] focus:bg-[var(--card)] focus:border-[var(--enc)] outline-none font-mono text-sm uppercase tracking-wider text-[var(--text)]"
        />

        <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-recessed)]">
          <div className="flex items-center justify-between mb-2.5 text-xs">
            <span className="text-[var(--text-muted)] font-medium uppercase tracking-wider">
              {strings.characterMapping}
            </span>
            {activeOuterIdx !== -1 && (
              <span className="font-mono text-[var(--enc)] font-semibold">
                {activeInputChar} → {activeOutputChar} ({mode === 'encrypt' ? `+${shift}` : `-${shift}`})
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 min-h-[68px] items-center">
            {upperText.split('').map((ch, idx) => {
              const outCh = outputText[idx];
              const isSelected = idx === activeLetterIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveLetterIdx(idx)}
                  className={`flex flex-col items-center px-2 py-1 rounded-md border font-mono text-xs transition ${
                    isSelected
                      ? 'bg-[var(--enc)] border-[var(--enc)] text-white'
                      : 'bg-[var(--card)] border-[var(--border)] text-[var(--text)] hover:border-[var(--enc)]'
                  }`}
                >
                  <span className={isSelected ? 'opacity-80' : 'text-[var(--text-muted)]'}>
                    {ch === ' ' ? '␣' : ch}
                  </span>
                  <span className="text-[10px] leading-none my-0.5 opacity-50">↓</span>
                  <span className="font-bold">{outCh === ' ' ? '␣' : outCh}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--enc-tint)]">
          <div className="text-xs font-medium uppercase tracking-wider text-[var(--enc)] mb-1">
            {mode === 'encrypt' ? strings.ciphertextOutput : strings.decryptedPlaintext}
          </div>
          <div className="font-mono text-base font-bold tracking-widest text-[var(--text)] break-all">
            {outputText || '—'}
          </div>
        </div>
      </div>
    </div>
  );
}
