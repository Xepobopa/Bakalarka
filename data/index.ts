import { en } from './en';
import { sk } from './sk';
import type { Dictionary, LanguageCode } from './types';

export const DICTIONARIES: Record<LanguageCode, Dictionary> = {
  en,
  sk,
};

export * from './types';
export { en, sk };
