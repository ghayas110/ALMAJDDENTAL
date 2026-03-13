'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { translations, Locale, Translations } from '@/i18n';

interface LanguageContextType {
  locale: Locale;
  dir: 'rtl' | 'ltr';
  isRTL: boolean;
  t: Translations;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('ar');

  const toggleLanguage = useCallback(() => {
    setLocale((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const isRTL = locale === 'ar';
  const t = translations[locale];

  return (
    <LanguageContext.Provider value={{ locale, dir, isRTL, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
