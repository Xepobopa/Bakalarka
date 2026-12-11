'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  DICTIONARIES,
  type AlgoId,
  type LanguageCode,
  type LevelKey,
  type ModuleId,
  type TabId,
} from '@/data';
import Dashboard from './Dashboard';
import Header from './Header';
import ModuleWorkspace from './ModuleWorkspace';
import TeacherView from './TeacherView';
import { parseRoute, studentPath, teacherPath, type TeacherAlgo } from '@/lib/routes';

const LIGHT_THEME_VARS: Record<string, string> = {
  '--canvas': '#EAE7E0',
  '--card': '#F5F3EE',
  '--surface-recessed': '#E3DFD6',
  '--border': '#CFCAC0',
  '--text': '#1E1F22',
  '--text-secondary': '#57595E',
  '--text-muted': '#7A7C82',
  '--enc': '#2C4A6E',
  '--enc-tint': '#DDE5EE',
  '--comp': '#265C56',
  '--comp-tint': '#DAE8E6',
  '--success': '#2E6B46',
  '--error': '#A83C32',
};

const DARK_THEME_VARS: Record<string, string> = {
  '--canvas': '#1B1C1E',
  '--card': '#242629',
  '--surface-recessed': '#2C2F33',
  '--border': '#35383D',
  '--text': '#E4E2DC',
  '--text-secondary': '#A8A6A0',
  '--text-muted': '#7D7C78',
  '--enc': '#6E98C8',
  '--enc-tint': '#212D3A',
  '--comp': '#63AEA4',
  '--comp-tint': '#1E2F2D',
  '--success': '#589C70',
  '--error': '#D16960',
};

export default function DataLabApp() {
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState<LanguageCode>('en');
  const [introOpen, setIntroOpen] = useState(true);
  const [completedAlgos, setCompletedAlgos] = useState<Partial<Record<AlgoId, boolean>>>({});
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const route = parseRoute(pathname) ?? { kind: 'home' as const };
  const from = searchParams.get('from');
  const teacherOrigin: TeacherAlgo | null = from === 'caesar' || from === 'vigenere' ? from : null;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--page-canvas', (dark ? DARK_THEME_VARS : LIGHT_THEME_VARS)['--canvas']);
    return () => { root.style.removeProperty('--page-canvas'); };
  }, [dark]);

  const dict = DICTIONARIES[lang];
  const currentModule = route.kind === 'student' ? dict.modules[route.module] : null;
  const themeVars = (dark ? DARK_THEME_VARS : LIGHT_THEME_VARS) as CSSProperties;

  const markAlgoComplete = (algoId: AlgoId) => {
    setCompletedAlgos((prev) => ({ ...prev, [algoId]: true }));
  };

  const navigate = (path: string) => {
    if (`${window.location.pathname}${window.location.search}` !== path) {
      window.history.pushState(null, '', path);
    }
  };

  const studentUrl = (module: ModuleId, level: LevelKey, tab: TabId) => {
    const path = studentPath(module, level, tab);
    return teacherOrigin ? `${path}?from=${teacherOrigin}` : path;
  };

  const openModule = (modId: ModuleId) => {
    navigate(`/modules/${modId}`);
    setIntroOpen(true);
  };

  const openStudent = (algo: TeacherAlgo, tab: TabId) => {
    const level = algo === 'caesar' ? 'basic' : 'advanced';
    navigate(`${studentPath('encryption', level, tab)}?from=${algo}`);
    setIntroOpen(true);
    window.scrollTo(0, 0);
  };

  return (
    <div
      style={themeVars}
      className="min-h-screen bg-[var(--canvas)] text-[var(--text)] font-sans flex flex-col transition-colors duration-200"
    >
      <Header
        moduleTitle={route.kind === 'teacher' ? (lang === 'en' ? 'For teachers' : 'Pre učiteľov') : currentModule?.title}
        dark={dark}
        lang={lang}
        onToggleDark={() => setDark((d) => !d)}
        onChangeLang={setLang}
        onGoHome={() => navigate('/')}
        strings={dict.ui.header}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
        {route.kind === 'teacher' ? (
          <TeacherView dict={dict} lang={lang} selected={route.algorithm} onSelect={(algo) => navigate(teacherPath(algo))} onOpenStudent={openStudent} />
        ) : !currentModule ? (
          <Dashboard
            modules={dict.modules}
            plannedModules={dict.plannedModules}
            completedAlgos={completedAlgos}
            onOpenModule={openModule}
            onOpenTeachers={() => navigate('/teachers')}
            teacherTitle={lang === 'en' ? 'For teachers' : 'Pre učiteľov'}
            teacherDescription={lang === 'en' ? 'Encryption lesson plans and answers · accessible to everyone' : 'Scenáre hodín šifrovania a odpovede · dostupné každému'}
            strings={dict.ui.dashboard}
          />
        ) : (
          <div className="space-y-4">
            {teacherOrigin && (
              <button type="button" onClick={() => navigate(teacherPath(teacherOrigin))} className="rounded-md border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--text-secondary)] hover:border-[var(--enc)] hover:text-[var(--text)]">
                ← {lang === 'en' ? 'Back to teacher materials' : 'Späť k materiálom pre učiteľa'}
              </button>
            )}
            {route.kind === 'student' && <ModuleWorkspace
              module={currentModule}
              levelKey={route.level}
              activeTab={route.tab}
              introOpen={introOpen}
              dark={dark}
              completedAlgos={completedAlgos}
              ui={dict.ui}
              onSelectLevel={(level) => navigate(studentUrl(route.module, level, 'explore'))}
              onSelectTab={(tab) => navigate(studentUrl(route.module, route.level, tab))}
              onToggleIntro={() => setIntroOpen((o) => !o)}
              onMarkAlgoComplete={markAlgoComplete}
            />}
          </div>
        )}
      </main>
    </div>
  );
}
