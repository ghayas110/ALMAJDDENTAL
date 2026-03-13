import { ar } from './ar';
import { en } from './en';

export type Locale = 'ar' | 'en';

export const translations: Record<Locale, typeof ar> = {
  ar,
  en,
};

export type Translations = typeof ar;
