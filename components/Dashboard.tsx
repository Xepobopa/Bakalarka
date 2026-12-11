'use client';

import { ArrowRight } from 'lucide-react';
import type {
  AccentToken,
  AlgoId,
  ModuleContent,
  ModuleId,
  PlannedModuleCard,
  UiStrings,
} from '@/data/types';

export interface DashboardProps {
  modules: Record<ModuleId, ModuleContent>;
  plannedModules: PlannedModuleCard[];
  completedAlgos: Partial<Record<AlgoId, boolean>>;
  onOpenModule: (modId: ModuleId) => void;
  onOpenTeachers: () => void;
  teacherTitle: string;
  teacherDescription: string;
  strings: UiStrings['dashboard'];
}

const ACTIVE_MODULE_ORDER: ModuleId[] = ['encryption', 'compression'];

const ACCENT_STYLES: Record<AccentToken, { hoverBorder: string; text: string }> = {
  enc: {
    hoverBorder: 'hover:border-[var(--enc)]',
    text: 'text-[var(--enc)]',
  },
  comp: {
    hoverBorder: 'hover:border-[var(--comp)]',
    text: 'text-[var(--comp)]',
  },
};

export default function Dashboard({
  modules,
  plannedModules,
  completedAlgos,
  onOpenModule,
  onOpenTeachers,
  teacherTitle,
  teacherDescription,
  strings,
}: DashboardProps) {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold tracking-tight text-[var(--text)]">{strings.heading}</h1>
      <button type="button" onClick={onOpenTeachers} className="w-full text-left p-4 rounded-lg border border-[var(--enc)] bg-[var(--enc-tint)] hover:opacity-90 transition">
        <span className="block font-semibold text-[var(--text)]">{teacherTitle} <ArrowRight className="inline w-4 h-4" /></span>
        <span className="block mt-1 text-sm text-[var(--text-secondary)]">{teacherDescription}</span>
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ACTIVE_MODULE_ORDER.map((modId) => {
          const mod = modules[modId];
          const accent = ACCENT_STYLES[mod.accent];
          const doneCount =
            (completedAlgos[mod.levels.basic.id] ? 1 : 0) +
            (completedAlgos[mod.levels.advanced.id] ? 1 : 0);

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onOpenModule(mod.id)}
              className={`text-left p-6 rounded-lg border border-[var(--border)] bg-[var(--card)] ${accent.hoverBorder} transition flex flex-col justify-between min-h-[176px]`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className={`${accent.text} font-semibold`}>{mod.num}</span>
                  <span className="text-[var(--text-muted)]">
                    {doneCount}/2 {strings.completedLabel}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-[var(--text)]">{mod.title}</h2>
                <p className="text-sm text-[var(--text-secondary)]">{mod.subtitle}</p>
              </div>
              <div
                className={`pt-4 mt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-medium ${accent.text}`}
              >
                <span>{strings.openModule}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          );
        })}

        {plannedModules.map((planned) => (
          <div
            key={planned.id}
            className="p-6 rounded-lg border border-[var(--border)] bg-[var(--surface-recessed)]/70 flex flex-col justify-between min-h-[176px] opacity-75"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                <span>{planned.num}</span>
                <span>{strings.inDevelopment}</span>
              </div>
              <h2 className="text-lg font-bold text-[var(--text-secondary)]">{planned.title}</h2>
              <p className="text-sm text-[var(--text-muted)]">{planned.subtitle}</p>
            </div>
            <div className="pt-4 mt-4 border-t border-[var(--border)] text-xs text-[var(--text-muted)]">
              {strings.plannedModule}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
