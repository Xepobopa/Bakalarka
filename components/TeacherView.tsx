'use client';

import type { Dictionary, LanguageCode, TabId } from '@/data/types';
import type { TeacherAlgo } from '@/lib/routes';
import { caesarLesson } from '@/data/teacher/caesar';
import { vigenereLesson } from '@/data/teacher/vigenere';

const ORDER = ['caesar', 'vigenere'] as const;
const LESSONS = { caesar: caesarLesson, vigenere: vigenereLesson };
const TEXT = {
  en: {
    title: 'For teachers', warning: 'These materials contain answers and are accessible to anyone. Collapse the answer section before sharing your screen.',
    proposed: 'Proposed lesson · ages 15–18 · approximately 40 minutes. Timing is flexible; adapt it to your class.',
    choose: 'Choose an algorithm',
    stages: 'Lesson stages', teacher: 'Teacher', students: 'Students', outcome: 'Expected outcome', minutes: 'min',
    difficulties: 'Possible difficulties and teaching suggestions', optional: 'If time remains', open: 'Open student section',
    answers: 'Answers and explanations (click to show)', practice: 'Practice', check: 'Check', answer: 'Answer', alternatives: 'Also accepted', explanation: 'Explanation', grid: 'Grid answer, row by row',
  },
  sk: {
    title: 'Pre učiteľov', warning: 'Tieto materiály obsahujú odpovede a sú dostupné každému. Pred zdieľaním obrazovky blok odpovedí zatvorte.',
    proposed: 'Návrh vyučovacej hodiny · žiaci vo veku 15–18 rokov · približne 40 minút. Čas je orientačný; prispôsobte ho svojej triede.',
    choose: 'Vyberte algoritmus',
    stages: 'Priebeh hodiny', teacher: 'Učiteľ', students: 'Žiaci', outcome: 'Očakávaný výsledok', minutes: 'min',
    difficulties: 'Možné ťažkosti a odporúčania pre učiteľa', optional: 'Ak zostane čas', open: 'Otvoriť žiacku časť',
    answers: 'Odpovede a vysvetlenia (kliknutím zobrazíte)', practice: 'Precvičovanie', check: 'Overenie', answer: 'Odpoveď', alternatives: 'Uznávané alternatívy', explanation: 'Vysvetlenie', grid: 'Riešenie mriežky po riadkoch',
  },
} as const;

interface TeacherViewProps {
  dict: Dictionary;
  lang: LanguageCode;
  selected: TeacherAlgo;
  onSelect: (algo: TeacherAlgo) => void;
  onOpenStudent: (algo: TeacherAlgo, tab: TabId) => void;
}

export default function TeacherView({ dict, lang, selected, onSelect, onOpenStudent }: TeacherViewProps) {
  const t = TEXT[lang];
  const algorithms = [dict.modules.encryption.levels.basic, dict.modules.encryption.levels.advanced];
  const algorithm = algorithms.find((item) => item.id === selected)!;
  const lesson = LESSONS[selected][lang];

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-xl font-bold tracking-tight">{t.title}</h1>
        <p className="text-sm text-[var(--text-secondary)]">{t.proposed}</p>
        <p className="text-sm text-[var(--text-secondary)] border-l-4 border-[var(--enc)] pl-3">{t.warning}</p>
      </div>
      <div>
        <h2 className="text-sm font-semibold mb-2">{t.choose}</h2>
        <div className="flex flex-wrap gap-2">
          {ORDER.map((id) => (
            <button key={id} type="button" aria-pressed={id === selected} onClick={() => onSelect(id)} className={`px-3 py-2 rounded-md border text-sm text-left transition ${id === selected ? 'border-[var(--enc)] bg-[var(--enc-tint)] text-[var(--text)]' : 'border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)]'}`}>
              {algorithms.find((item) => item.id === id)!.name}
            </button>
          ))}
        </div>
      </div>
      <section className="space-y-5" aria-label={algorithm.name}>
        <h2 className="text-lg font-bold">{algorithm.name}</h2>
        <h3 className="font-semibold">{t.stages}</h3>
        <ol className="space-y-3">
          {lesson.stages.map((stage, index) => (
            <li key={index} className="p-4 rounded-lg border border-[var(--border)] bg-[var(--card)] space-y-2">
              <div className="flex justify-between gap-3"><h4 className="font-semibold">{index + 1}. {stage.title}</h4><span className="text-sm font-mono whitespace-nowrap text-[var(--enc)]">{stage.minutes} {t.minutes}</span></div>
              {[[t.teacher, stage.teacher], [t.students, stage.students], [t.outcome, stage.outcome]].map(([label, content]) => <p key={label} className="text-sm text-[var(--text-secondary)]"><strong className="text-[var(--text)]">{label}:</strong> {content}</p>)}
              {stage.tabs.length > 0 && <div className="flex flex-wrap gap-2 pt-1">{stage.tabs.map((tab) => <button key={tab} type="button" onClick={() => onOpenStudent(selected, tab)} className="rounded border border-[var(--border)] bg-[var(--surface-recessed)] px-2.5 py-1.5 text-xs text-[var(--text)] hover:border-[var(--enc)]">{t.open}: {dict.ui.workspace.tabs[tab]}</button>)}</div>}
            </li>
          ))}
        </ol>
        <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-recessed)] space-y-2">
          <h3 className="font-semibold">{t.difficulties}</h3><ul className="list-disc pl-5 text-sm text-[var(--text-secondary)] space-y-1">{lesson.difficulties.map((difficulty) => <li key={difficulty}>{difficulty}</li>)}</ul>
          <p className="text-sm text-[var(--text-secondary)]"><strong className="text-[var(--text)]">{t.optional}:</strong> {lesson.optional}</p>
          <button type="button" onClick={() => onOpenStudent(selected, 'learn')} className="rounded border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 text-xs text-[var(--text)] hover:border-[var(--enc)]">{t.open}: {dict.ui.workspace.tabs.learn}</button>
        </div>
        <details key={selected} className="p-4 rounded-lg border border-[var(--enc)] bg-[var(--card)]">
          <summary className="font-semibold cursor-pointer">{t.answers}</summary>
          <div className="space-y-5 pt-4">
            <h3 className="font-semibold">{t.practice}</h3>
            {algorithm.tasks.map((task) => (
              <div key={task.id} className="text-sm space-y-1 border-b border-[var(--border)] pb-3">
                <p className="font-semibold">{task.difficulty}: {task.prompt}</p><p className="text-[var(--text-secondary)]">{task.given}</p>
                {task.targetGrid ? <div><strong>{t.grid}:</strong><pre className="font-mono mt-1">{Array.from({ length: Math.sqrt(task.targetGrid.length) }, (_, row) => task.targetGrid!.slice(row * Math.sqrt(task.targetGrid!.length), (row + 1) * Math.sqrt(task.targetGrid!.length)).join(' ')).join('\n')}</pre></div> : <p><strong>{t.answer}:</strong> {task.answer}</p>}
                {task.altAnswers && task.altAnswers.length > 0 && <p><strong>{t.alternatives}:</strong> {task.altAnswers.join(', ')}</p>}
                <p className="text-[var(--text-secondary)]"><strong>{t.explanation}:</strong> {task.hints[task.hints.length - 1]} {task.takeaway}</p>
              </div>
            ))}
            <h3 className="font-semibold">{t.check}</h3>
            {algorithm.quiz.map((question, index) => <div key={index} className="text-sm space-y-1 border-b border-[var(--border)] pb-3"><p className="font-semibold">{index + 1}. {question.q}</p><p><strong>{t.answer}:</strong> {question.options[question.correct]}</p><p className="text-[var(--text-secondary)]"><strong>{t.explanation}:</strong> {question.explanation}</p></div>)}
          </div>
        </details>
      </section>
    </div>
  );
}
