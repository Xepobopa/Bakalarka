'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { AccentToken, AlgoId, PracticeTask, UiStrings } from '@/data/types';
import { computeRLE } from '@/lib/algorithms';
import CaesarModel from '@/modules/encryption/CaesarModel';
import VigenereModel from '@/modules/encryption/VigenereModel';

export interface PracticeViewProps {
  algoId: AlgoId;
  tasks: PracticeTask[];
  accentVar: AccentToken;
  dark: boolean;
  onComplete?: () => void;
  strings: UiStrings['practice'];
  caesarStrings: UiStrings['caesar'];
  vigenereStrings: UiStrings['vigenere'];
}

export default function PracticeView({
  algoId,
  tasks,
  accentVar,
  dark,
  onComplete,
  strings,
  caesarStrings,
  vigenereStrings,
}: PracticeViewProps) {
  const [taskIdx, setTaskIdx] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [miniGrid, setMiniGrid] = useState<number[]>(() => Array<number>(16).fill(0));
  const [hintLevel, setHintLevel] = useState(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});
  const [showTool, setShowTool] = useState(true);

  const task = tasks[taskIdx];

  const selectTask = (idx: number) => {
    setTaskIdx(idx);
    setUserInput('');
    setMiniGrid(Array<number>(16).fill(0));
    setHintLevel(0);
    setStatus(solvedMap[tasks[idx].id] ? 'correct' : 'idle');
  };

  const checkAnswer = (e?: FormEvent) => {
    e?.preventDefault();
    if (task.isGridTask && task.targetGrid) {
      const isMatch = miniGrid.every((v, i) => v === task.targetGrid?.[i]);
      if (isMatch) {
        setStatus('correct');
        const updated = { ...solvedMap, [task.id]: true };
        setSolvedMap(updated);
        if (Object.keys(updated).length === tasks.length) onComplete?.();
      } else {
        setStatus('wrong');
      }
      return;
    }

    let cleanUser = userInput.trim().toUpperCase();
    let cleanTarget = (task.answer ?? '').trim().toUpperCase();

    if (task.normalizeRle) {
      cleanUser = cleanUser.replace(/×/g, 'X').replace(/\s+/g, ' ');
      cleanTarget = cleanTarget.replace(/×/g, 'X').replace(/\s+/g, ' ');
    }

    const alts = (task.altAnswers || []).map((a) => a.toUpperCase());

    if (cleanUser === cleanTarget || alts.includes(cleanUser)) {
      setStatus('correct');
      const updated = { ...solvedMap, [task.id]: true };
      setSolvedMap(updated);
      if (Object.keys(updated).length === tasks.length) onComplete?.();
    } else {
      setStatus('wrong');
    }
  };

  return (
    <div className="space-y-5">
      {/* Difficulty Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-md border border-[var(--border)] bg-[var(--surface-recessed)] p-0.5">
          {tasks.map((t, idx) => {
            const isSolved = solvedMap[t.id];
            const isActive = idx === taskIdx;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTask(idx)}
                className={`px-3.5 py-1.5 rounded text-xs font-medium transition flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[var(--card)] text-[var(--text)] border border-[var(--border)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                <span>{t.difficulty}</span>
                {isSolved && <Check className="w-3.5 h-3.5 text-[var(--success)]" />}
              </button>
            );
          })}
        </div>

        {(algoId === 'caesar' || algoId === 'vigenere') && (
          <button
            type="button"
            onClick={() => setShowTool((s) => !s)}
            className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)] underline underline-offset-4"
          >
            {showTool ? strings.hideWorkbench : strings.showWorkbench}
          </button>
        )}
      </div>

      {/* Task Panel */}
      <div className="p-6 rounded-lg border border-[var(--border)] bg-[var(--card)] space-y-4">
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span className="uppercase tracking-wider font-medium">
            {strings.taskLabel} {taskIdx + 1} · {task.difficulty}
          </span>
          <span className="font-mono">
            {Object.keys(solvedMap).length}/{tasks.length} {strings.solvedLabel}
          </span>
        </div>

        <p className="text-sm sm:text-base font-medium text-[var(--text)] leading-relaxed">
          {task.prompt}
        </p>

        <div className="px-4 py-3 rounded-md border border-[var(--border)] bg-[var(--surface-recessed)] font-mono text-sm text-[var(--text)] tracking-wider">
          {task.given}
        </div>

        {task.isGridTask ? (
          <div className="flex flex-col items-center py-2 space-y-3">
            <div className="grid grid-cols-4 gap-1 p-1.5 rounded-md border border-[var(--border)] bg-[var(--border)]">
              {miniGrid.map((val, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setMiniGrid((prev) => prev.map((v, i) => (i === idx ? (v ? 0 : 1) : v)));
                    setStatus('idle');
                  }}
                  className={`w-11 h-11 rounded-[3px] font-mono text-sm font-semibold transition ${
                    val === 1
                      ? 'bg-[#1E1F22] text-[#E4E2DC]'
                      : 'bg-[var(--card)] text-[var(--text-muted)]'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
            <div className="text-xs font-mono text-[var(--text-secondary)]">
              {strings.currentRle}{' '}
              <span className="font-semibold text-[var(--comp)]">
                {computeRLE(miniGrid)
                  .map((r) => `${r.count}×${r.bit}`)
                  .join(' ')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => checkAnswer()}
              className="px-5 py-2 rounded-md text-white text-sm font-medium"
              style={{ backgroundColor: `var(--${accentVar})` }}
            >
              {strings.checkAnswer}
            </button>
          </div>
        ) : (
          <form onSubmit={checkAnswer} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={userInput}
              onChange={(e) => {
                setUserInput(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder={task.placeholder}
              className="flex-1 px-3.5 py-2 rounded-md border border-[var(--border)] bg-[var(--surface-recessed)] focus:bg-[var(--card)] outline-none font-mono text-sm uppercase tracking-wider text-[var(--text)]"
            />
            <button
              type="submit"
              className="px-5 py-2 rounded-md text-white text-sm font-medium transition hover:opacity-95"
              style={{ backgroundColor: `var(--${accentVar})` }}
            >
              {strings.checkAnswer}
            </button>
          </form>
        )}

        {/* Hint & Next Controls */}
        <div className="flex items-center justify-between pt-2 border-t border-[var(--border)] text-xs">
          <button
            type="button"
            disabled={hintLevel >= task.hints.length}
            onClick={() => setHintLevel((h) => Math.min(task.hints.length, h + 1))}
            className="font-medium text-[var(--text-secondary)] hover:text-[var(--text)] disabled:opacity-40 underline underline-offset-4"
          >
            {hintLevel === 0
              ? strings.showHintOne
              : hintLevel < task.hints.length
              ? strings.showNextHint
              : strings.allHintsShown}
          </button>

          {status === 'correct' && taskIdx < tasks.length - 1 && (
            <button
              type="button"
              onClick={() => selectTask(taskIdx + 1)}
              className="font-semibold flex items-center gap-1"
              style={{ color: `var(--${accentVar})` }}
            >
              {strings.nextTask} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {hintLevel > 0 && (
          <div className="space-y-2">
            {task.hints.slice(0, hintLevel).map((h, i) => (
              <div
                key={i}
                className="px-3.5 py-2.5 rounded-md border border-[var(--border)] bg-[var(--surface-recessed)] text-xs text-[var(--text-secondary)]"
              >
                <span className="font-semibold text-[var(--text)]">
                  {strings.hintPrefix} {i + 1}:
                </span>{' '}
                {h}
              </div>
            ))}
          </div>
        )}

        {status === 'wrong' && (
          <div className="px-3.5 py-2.5 rounded-md border border-[var(--error)]/40 bg-[var(--error)]/10 text-xs text-[var(--error)] flex items-center gap-2">
            <X className="w-4 h-4 shrink-0" />
            {strings.wrongFeedback}
          </div>
        )}

        {status === 'correct' && (
          <div className="px-4 py-3 rounded-md border border-[var(--success)]/40 bg-[var(--success)]/10 text-xs text-[var(--text)] space-y-1">
            <div className="font-semibold text-[var(--success)] flex items-center gap-1.5">
              <Check className="w-4 h-4" /> {strings.correctTitle}
            </div>
            <p className="text-[var(--text-secondary)]">
              <strong className="text-[var(--text)]">{strings.whyThisWorks}</strong>{' '}
              {task.takeaway}
            </p>
          </div>
        )}
      </div>

      {/* Embedded Working Instrument */}
      {showTool && algoId === 'caesar' && (
        <div className="p-5 rounded-lg border border-[var(--border)] bg-[var(--card)]">
          <div className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] mb-3">
            {strings.caesarWorkbenchTitle}
          </div>
          <CaesarModel
            initialShift={4}
            initialText="WIGVIX"
            compact
            dark={dark}
            strings={caesarStrings}
          />
        </div>
      )}

      {showTool && algoId === 'vigenere' && (
        <div className="p-5 rounded-lg border border-[var(--border)] bg-[var(--card)]">
          <div className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] mb-3">
            {strings.vigenereWorkbenchTitle}
          </div>
          <VigenereModel compact strings={vigenereStrings} />
        </div>
      )}
    </div>
  );
}
