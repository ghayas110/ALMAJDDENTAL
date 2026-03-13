'use client';

import Link from 'next/link';
import { useLanguage } from './LanguageProvider';

export default function Navigation() {
  const { t, locale, toggleLanguage } = useLanguage();

  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-[10px] z-[1000] border-b border-gray-200 shadow-sm py-4">
      <div className="w-full max-w-[1200px] mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <img src="/images/logo.png" alt={t.clinicName} className="h-10 w-auto" />
        </Link>
        
        <nav className="hidden md:block">
          <ul className="flex gap-8 items-center">
            <li>
              <Link href="/" className="font-medium text-[0.95rem] text-gray-900 relative hover:text-primary transition-colors after:content-[''] after:absolute after:w-0 after:h-[2px] after:-bottom-1 after:left-0 after:bg-primary hover:after:w-full after:transition-all after:duration-300">
                {t.nav.home}
              </Link>
            </li>
            <li>
              <Link href="/services" className="font-medium text-[0.95rem] text-gray-900 relative hover:text-primary transition-colors after:content-[''] after:absolute after:w-0 after:h-[2px] after:-bottom-1 after:left-0 after:bg-primary hover:after:w-full after:transition-all after:duration-300">
                {t.nav.services}
              </Link>
            </li>
            <li>
              <Link href="/about" className="font-medium text-[0.95rem] text-gray-900 relative hover:text-primary transition-colors after:content-[''] after:absolute after:w-0 after:h-[2px] after:-bottom-1 after:left-0 after:bg-primary hover:after:w-full after:transition-all after:duration-300">
                {t.nav.about}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="font-medium text-[0.95rem] text-gray-900 relative hover:text-primary transition-colors after:content-[''] after:absolute after:w-0 after:h-[2px] after:-bottom-1 after:left-0 after:bg-primary hover:after:w-full after:transition-all after:duration-300">
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </nav>
        
        <div className="flex items-center gap-3">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 hover:border-primary hover:text-primary transition-all text-[0.85rem] font-bold"
            aria-label="Toggle language"
          >
            🌐 {locale === 'ar' ? 'EN' : 'عربي'}
          </button>
          <Link href="/contact" className="btn btn-primary">{t.nav.bookAppointment}</Link>
        </div>
      </div>
    </header>
  );
}
