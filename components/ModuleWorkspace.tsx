'use client';

import { Check } from 'lucide-react';
import type { AlgoId, LevelKey, ModuleContent, TabId, UiStrings } from '@/data/types';
import CaesarModel from '@/modules/encryption/CaesarModel';
import VigenereModel from '@/modules/encryption/VigenereModel';
import RLEModel from '@/modules/compression/RLEModel';
import HuffmanModel from '@/modules/compression/HuffmanModel';
import ExploreIntro from './ExploreIntro';
import FlashcardsView from './FlashcardsView';
import PracticeView from './PracticeView';
import QuizView from './QuizView';

export interface ModuleWorkspaceProps {
  module: ModuleContent;
  levelKey: LevelKey;
  activeTab: TabId;
  introOpen: boolean;
  dark: boolean;
  completedAlgos: Partial<Record<AlgoId, boolean>>;
  ui: UiStrings;
  onSelectLevel: (level: LevelKey) => void;
  onSelectTab: (tab: TabId) => void;
  onToggleIntro: () => void;
  onMarkAlgoComplete: (algoId: AlgoId) => void;
}

const LEVEL_KEYS: LevelKey[] = ['basic', 'advanced'];
const TAB_ORDER: TabId[] = ['explore', 'learn', 'practice', 'check'];

export default function ModuleWorkspace({
  module,
  levelKey,
  activeTab,
  introOpen,
  dark,
  completedAlgos,
  ui,
  onSelectLevel,
  onSelectTab,
  onToggleIntro,
  onMarkAlgoComplete,
}: ModuleWorkspaceProps) {
  const currentAlgo = module.levels[levelKey];

  return (
    <div className="space-y-6">
      {/* Compact Sub-header with Algorithm Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[var(--text)]">
            {currentAlgo.name}
          </h1>
        </div>

        <div className="inline-flex rounded-md border border-[var(--border)] bg-[var(--surface-recessed)] p-0.5 self-start sm:self-auto">
          {LEVEL_KEYS.map((key) => {
            const lvl = module.levels[key];
            const isActive = levelKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectLevel(key)}
                className={`px-3.5 py-1.5 rounded text-xs font-medium transition flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[var(--card)] text-[var(--text)] border border-[var(--border)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                <span>{lvl.label}</span>
                {completedAlgos[lvl.id] && (
                  <Check className="w-3.5 h-3.5 text-[var(--success)]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Underline Tab Navigation */}
      <nav className="flex gap-6 border-b border-[var(--border)] overflow-x-auto">
        {TAB_ORDER.map((tabId) => {
          const isActive = activeTab === tabId;
          return (
            <button
              key={tabId}
              type="button"
              onClick={() => onSelectTab(tabId)}
              className={`pb-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition -mb-[1px] ${
                isActive
                  ? 'text-[var(--text)]'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
              }`}
              style={isActive ? { borderColor: `var(--${module.accent})` } : undefined}
            >
              {ui.workspace.tabs[tabId]}
            </button>
          );
        })}
      </nav>

      {/* Tab Content */}
      {activeTab === 'explore' && (
        <div className="space-y-5">
          <ExploreIntro
            title={ui.workspace.howItWorks}
            intro={currentAlgo.intro}
            accentVar={module.accent}
            open={introOpen}
            onToggle={onToggleIntro}
          />

          <div className="p-5 rounded-lg border border-[var(--border)] bg-[var(--card)]">
            {currentAlgo.id === 'caesar' && (
              <CaesarModel dark={dark} strings={ui.caesar} />
            )}
            {currentAlgo.id === 'vigenere' && <VigenereModel strings={ui.vigenere} />}
            {currentAlgo.id === 'rle' && <RLEModel strings={ui.rle} />}
            {currentAlgo.id === 'huffman' && (
              <HuffmanModel dark={dark} strings={ui.huffman} />
            )}
          </div>
        </div>
      )}

      {activeTab === 'learn' && (
        <div className="p-5 rounded-lg border border-[var(--border)] bg-[var(--card)]">
          <FlashcardsView
            key={currentAlgo.id}
            cards={currentAlgo.cards}
            accentVar={module.accent}
            strings={ui.flashcards}
          />
        </div>
      )}

      {activeTab === 'practice' && (
        <PracticeView
          key={currentAlgo.id}
          algoId={currentAlgo.id}
          tasks={currentAlgo.tasks}
          accentVar={module.accent}
          dark={dark}
          strings={ui.practice}
          caesarStrings={ui.caesar}
          vigenereStrings={ui.vigenere}
        />
      )}

      {activeTab === 'check' && (
        <QuizView
          key={currentAlgo.id}
          questions={currentAlgo.quiz}
          accentVar={module.accent}
          onComplete={() => onMarkAlgoComplete(currentAlgo.id)}
          strings={ui.quiz}
        />
      )}
    </div>
  );
}
