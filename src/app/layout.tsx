import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { LanguageProvider } from '@/components/LanguageProvider';
import ClientBody from '@/components/ClientBody';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'عيادة المجد لطب الأسنان | AL MAJD DENTAL Clinic',
  description: 'نقدم خدمات طب أسنان عالية الجودة مع نهج يضع المريض أولاً. Providing high-quality dental services with a patient-first approach.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <LanguageProvider>
        <ClientBody className={`${inter.variable} max-w-[100vw] overflow-x-hidden font-sans text-gray-900 bg-white leading-relaxed`}>
          <Navigation />
          <main>
            {children}
          </main>
          <Footer />
        </ClientBody>
      </LanguageProvider>
    </html>
  );
}
