import type { AlgoId, LevelKey, ModuleId, TabId } from '@/data/types';

export type TeacherAlgo = 'caesar' | 'vigenere';
export const ALGORITHMS: Record<ModuleId, Record<LevelKey, AlgoId>> = {
  encryption: { basic: 'caesar', advanced: 'vigenere' },
  compression: { basic: 'rle', advanced: 'huffman' },
};
export const TABS: TabId[] = ['explore', 'learn', 'practice', 'check'];

export type AppRoute =
  | { kind: 'home' }
  | { kind: 'teacher'; algorithm: TeacherAlgo }
  | { kind: 'student'; module: ModuleId; level: LevelKey; tab: TabId };

export function parseRoute(pathname: string): AppRoute | null {
  const parts = pathname.split('/').filter(Boolean);
  if (!parts.length) return { kind: 'home' };
  if (parts[0] === 'teachers' && parts.length <= 2 && (!parts[1] || parts[1] === 'caesar' || parts[1] === 'vigenere')) {
    return { kind: 'teacher', algorithm: (parts[1] || 'caesar') as TeacherAlgo };
  }
  if (parts[0] !== 'modules' || parts.length < 2 || parts.length > 4) return null;
  const moduleId = parts[1];
  if (moduleId !== 'encryption' && moduleId !== 'compression') return null;
  const levels = ALGORITHMS[moduleId];
  const level = !parts[2] || parts[2] === levels.basic ? 'basic' : parts[2] === levels.advanced ? 'advanced' : null;
  if (!level || (parts[3] && !TABS.includes(parts[3] as TabId))) return null;
  return { kind: 'student', module: moduleId, level, tab: (parts[3] || 'explore') as TabId };
}

export function studentPath(module: ModuleId, level: LevelKey, tab: TabId): string {
  return `/modules/${module}/${ALGORITHMS[module][level]}/${tab}`;
}

export function teacherPath(algo: TeacherAlgo): string {
  return `/teachers/${algo}`;
}
