export type LanguageCode = 'en' | 'sk';

export type ModuleId = 'encryption' | 'compression';
export type LevelKey = 'basic' | 'advanced';
export type AlgoId = 'caesar' | 'vigenere' | 'rle' | 'huffman';
export type TabId = 'explore' | 'learn' | 'practice' | 'check';
export type AccentToken = 'enc' | 'comp';

export interface AlgorithmIntro {
  idea: string;
  steps: string[];
  realWorld: string;
}

export interface Flashcard {
  id: string;
  tag: string;
  front: string;
  back: string;
}

export interface PracticeTask {
  id: string;
  difficulty: string;
  prompt: string;
  given: string;
  placeholder?: string;
  answer?: string;
  altAnswers?: string[];
  normalizeRle?: boolean;
  isGridTask?: boolean;
  targetGrid?: number[];
  hints: string[];
  takeaway: string;
}

export interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface AlgorithmContent {
  id: AlgoId;
  label: string;
  name: string;
  intro: AlgorithmIntro;
  cards: Flashcard[];
  tasks: PracticeTask[];
  quiz: QuizQuestion[];
}

export interface ModuleContent {
  id: ModuleId;
  num: string;
  title: string;
  subtitle: string;
  accent: AccentToken;
  levels: Record<LevelKey, AlgorithmContent>;
}

export interface PlannedModuleCard {
  id: string;
  num: string;
  title: string;
  subtitle: string;
}

export interface UiStrings {
  header: {
    brand: string;
    toggleThemeTitle: string;
    themePaper: string;
    themeDark: string;
    languageSwitchLabel: string;
  };
  dashboard: {
    heading: string;
    completedLabel: string;
    openModule: string;
    inDevelopment: string;
    plannedModule: string;
  };
  workspace: {
    tabs: Record<TabId, string>;
    howItWorks: string;
  };
  caesar: {
    wheelTitle: string;
    outerPlain: string;
    innerCipher: string;
    shiftLabel: string;
    plaintextInput: string;
    ciphertextInput: string;
    encrypt: string;
    decrypt: string;
    inputPlaceholder: string;
    characterMapping: string;
    ciphertextOutput: string;
    decryptedPlaintext: string;
  };
  vigenere: {
    plaintextLabel: string;
    keywordLabel: string;
    keywordPlaceholder: string;
    breakdownLabel: string;
    colPrefix: string;
    rowPrefix: string;
    rowsHint: string;
    resultLabel: string;
    tabulaRectaTitle: string;
    tabulaRectaLegend: string;
  };
  rle: {
    bitmapTitle: string;
    bitmapLegend: string;
    presets: {
      letterA: string;
      smiley: string;
      stripes: string;
      checker: string;
      clear: string;
    };
    rawBitstream: string;
    rleTokensHeader: string;
    countByBit: string;
    formatNote: string;
    sizeComparison: string;
    expansion: string;
    saved: string;
    original: string;
    rlePrefix: string;
    bitsUnit: string;
    bitsPerTokenSuffix: string;
    expansionNote: string;
  };
  huffman: {
    sampleTextLabel: string;
    sampleTextPlaceholder: string;
    treeAssemblyHeader: string;
    mergePrompt: string;
    autoStep: string;
    reset: string;
    mergeError: string;
    nodeLabel: string;
    weightPrefix: string;
    treeTitle: string;
    rebuild: string;
    prefixCodebook: string;
    bitOne: string;
    bitFew: string;
    bitMany: string;
    encodedBitstream: string;
    smallerThanAscii: string;
    comparisonNote: string;
  };
  flashcards: {
    mastered: string;
    clickToFlip: string;
    markedAsKnown: string;
    term: string;
    definition: string;
    clickToFlipBack: string;
    reviewAgain: string;
    gotIt: string;
  };
  practice: {
    hideWorkbench: string;
    showWorkbench: string;
    taskLabel: string;
    solvedLabel: string;
    currentRle: string;
    checkAnswer: string;
    showHintOne: string;
    showNextHint: string;
    allHintsShown: string;
    nextTask: string;
    hintPrefix: string;
    wrongFeedback: string;
    correctTitle: string;
    whyThisWorks: string;
    caesarWorkbenchTitle: string;
    vigenereWorkbenchTitle: string;
  };
  quiz: {
    selfCheckSummary: string;
    scoreLabel: string;
    explanationLabel: string;
    retake: string;
    submit: string;
  };
}

export interface Dictionary {
  ui: UiStrings;
  modules: Record<ModuleId, ModuleContent>;
  plannedModules: PlannedModuleCard[];
}
