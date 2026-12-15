import { createContext } from 'react';
import type { Language, Translations } from './types';

export interface LanguageContextValue {
  language: Language;
  t: Translations;
  toggleLanguage: () => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
