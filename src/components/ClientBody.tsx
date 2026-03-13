'use client';

import { useEffect, ReactNode } from 'react';
import { useLanguage } from './LanguageProvider';

export default function ClientBody({ className, children }: { className: string; children: ReactNode }) {
  const { locale, dir } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return (
    <body className={className} dir={dir}>
      {children}
    </body>
  );
}
