import type { Language, Translations } from '../types';
import { en } from './en';
import { es } from './es';

export const dictionaries: Record<Language, Translations> = { es, en };
