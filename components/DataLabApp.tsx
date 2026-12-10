'use client';

import { useEffect, useState, type CSSProperties } from 'react';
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
  const [activeModuleId, setActiveModuleId] = useState<ModuleId | null>(null);
  const [levelKey, setLevelKey] = useState<LevelKey>('basic');
  const [activeTab, setActiveTab] = useState<TabId>('explore');
  const [introOpen, setIntroOpen] = useState(true);
  const [completedAlgos, setCompletedAlgos] = useState<Partial<Record<AlgoId, boolean>>>({});

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const dict = DICTIONARIES[lang];
  const currentModule = activeModuleId ? dict.modules[activeModuleId] : null;
  const themeVars = (dark ? DARK_THEME_VARS : LIGHT_THEME_VARS) as CSSProperties;

  const markAlgoComplete = (algoId: AlgoId) => {
    setCompletedAlgos((prev) => ({ ...prev, [algoId]: true }));
  };

  const openModule = (modId: ModuleId) => {
    setActiveModuleId(modId);
    setLevelKey('basic');
    setActiveTab('explore');
    setIntroOpen(true);
  };

  const handleSelectLevel = (nextLevel: LevelKey) => {
    setLevelKey(nextLevel);
    setActiveTab('explore');
  };

  return (
    <div
      style={themeVars}
      className="min-h-screen bg-[var(--canvas)] text-[var(--text)] font-sans flex flex-col transition-colors duration-200"
    >
      <Header
        moduleTitle={currentModule?.title}
        dark={dark}
        lang={lang}
        onToggleDark={() => setDark((d) => !d)}
        onChangeLang={setLang}
        onGoHome={() => setActiveModuleId(null)}
        strings={dict.ui.header}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
        {!currentModule ? (
          <Dashboard
            modules={dict.modules}
            plannedModules={dict.plannedModules}
            completedAlgos={completedAlgos}
            onOpenModule={openModule}
            strings={dict.ui.dashboard}
          />
        ) : (
          <ModuleWorkspace
            module={currentModule}
            levelKey={levelKey}
            activeTab={activeTab}
            introOpen={introOpen}
            dark={dark}
            completedAlgos={completedAlgos}
            ui={dict.ui}
            onSelectLevel={handleSelectLevel}
            onSelectTab={setActiveTab}
            onToggleIntro={() => setIntroOpen((o) => !o)}
            onMarkAlgoComplete={markAlgoComplete}
          />
        )}
      </main>
    </div>
  );
}
