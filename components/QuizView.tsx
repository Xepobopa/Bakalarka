'use client';

import { useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import type { AccentToken, QuizQuestion, UiStrings } from '@/data/types';
import { formatMessage } from '@/lib/format';

export interface QuizViewProps {
  questions: QuizQuestion[];
  accentVar: AccentToken;
  onComplete?: () => void;
  strings: UiStrings['quiz'];
}

export default function QuizView({
  questions,
  accentVar,
  onComplete,
  strings,
}: QuizViewProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.correct ? acc + 1 : acc),
    0
  );

  const handleSubmit = () => {
    setSubmitted(true);
    if (score >= Math.ceil(questions.length * 0.6)) {
      onComplete?.();
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between px-4 py-2.5 rounded-md border border-[var(--border)] bg-[var(--surface-recessed)] text-xs text-[var(--text-secondary)]">
        <span>{formatMessage(strings.selfCheckSummary, { count: questions.length })}</span>
        {submitted && (
          <span
            className={`font-mono font-bold ${
              score >= 3 ? 'text-[var(--success)]' : 'text-[var(--error)]'
            }`}
          >
            {strings.scoreLabel} {score}/{questions.length} (
            {Math.round((score / questions.length) * 100)}%)
          </span>
        )}
      </div>

      {questions.map((q, qIdx) => (
        <div
          key={qIdx}
          className="p-5 rounded-lg border border-[var(--border)] bg-[var(--card)] space-y-3"
        >
          <h4 className="text-sm font-semibold text-[var(--text)]">
            {qIdx + 1}. {q.q}
          </h4>
          <div className="space-y-1.5">
            {q.options.map((opt, oIdx) => {
              const isChosen = answers[qIdx] === oIdx;
              const isRight = q.correct === oIdx;

              let cls =
                'bg-[var(--surface-recessed)] border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)]';
              if (!submitted && isChosen) {
                cls = 'bg-[var(--card)] border-[var(--text)] text-[var(--text)] font-medium';
              } else if (submitted) {
                if (isRight) {
                  cls =
                    'bg-[var(--success)]/15 border-[var(--success)] text-[var(--text)] font-medium';
                } else if (isChosen && !isRight) {
                  cls = 'bg-[var(--error)]/15 border-[var(--error)] text-[var(--text)]';
                } else {
                  cls =
                    'bg-[var(--surface-recessed)] border-[var(--border)]/50 text-[var(--text-muted)]';
                }
              }

              return (
                <button
                  key={oIdx}
                  type="button"
                  disabled={submitted}
                  onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                  className={`w-full text-left px-3.5 py-2 rounded-md border text-xs sm:text-sm transition flex items-center justify-between ${cls}`}
                >
                  <span>{opt}</span>
                  {submitted && isRight && (
                    <Check className="w-4 h-4 text-[var(--success)] shrink-0" />
                  )}
                  {submitted && isChosen && !isRight && (
                    <X className="w-4 h-4 text-[var(--error)] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {submitted && (
            <div className="text-xs text-[var(--text-secondary)] pt-2 border-t border-[var(--border)]">
              <strong className="text-[var(--text)]">{strings.explanationLabel}</strong>{' '}
              {q.explanation}
            </div>
          )}
        </div>
      ))}

      <div className="flex justify-end pt-2">
        {submitted ? (
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
            className="px-4 py-2 rounded-md border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--surface-recessed)] text-sm font-medium text-[var(--text)] flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> {strings.retake}
          </button>
        ) : (
          <button
            type="button"
            disabled={Object.keys(answers).length < questions.length}
            onClick={handleSubmit}
            className="px-5 py-2 rounded-md text-white text-sm font-medium transition disabled:opacity-40"
            style={{ backgroundColor: `var(--${accentVar})` }}
          >
            {strings.submit} ({Object.keys(answers).length}/{questions.length})
          </button>
        )}
      </div>
    </div>
  );
}
