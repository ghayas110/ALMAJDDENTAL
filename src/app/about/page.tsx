'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      <section className="py-20 md:py-28">
        <div className="w-full max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-2xl animate-fade-in">
            <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80" alt="Dental Clinic Room" className="w-full aspect-video object-cover" />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-[2.5rem] sm:text-[3rem] font-bold leading-tight">{t.about.heroTitle1}<br/>{t.about.heroTitle2}</h1>
            <p className="mt-6 text-[1.1rem] text-muted">
              {t.about.heroDesc}
            </p>
            <Link href="#technology" className="btn btn-primary mt-8">{t.about.viewOurTech}</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16">{t.about.ourJourney}</h2>
          
          <div className="max-w-[800px] mx-auto relative ps-8 md:ps-16 before:content-[''] before:absolute before:top-0 before:bottom-0 before:start-[24px] md:before:start-[31px] before:w-[2px] before:bg-gray-200">
            
            <div className="relative mb-12 flex flex-col md:flex-row gap-4 md:gap-8 hover-card">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center text-xl md:text-2xl z-10 shrink-0 shadow-sm absolute -start-8 md:-start-16 md:relative">🏁</div>
              <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-xl flex-grow">
                <h3 className="text-xl font-bold mb-2">{t.about.foundation}</h3>
                <p className="text-muted text-[0.95rem] leading-relaxed">{t.about.foundationDesc}</p>
              </div>
            </div>
            
            <div className="relative mb-12 flex flex-col md:flex-row gap-4 md:gap-8 hover-card">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center text-xl md:text-2xl z-10 shrink-0 shadow-sm absolute -start-8 md:-start-16 md:relative">📈</div>
              <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-xl flex-grow">
                <h3 className="text-xl font-bold mb-2">{t.about.expansion}</h3>
                <p className="text-muted text-[0.95rem] leading-relaxed">{t.about.expansionDesc}</p>
              </div>
            </div>

            <div className="relative flex flex-col md:flex-row gap-4 md:gap-8 hover-card">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center text-xl md:text-2xl z-10 shrink-0 shadow-sm absolute -start-8 md:-start-16 md:relative">💻</div>
              <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-xl flex-grow">
                <h3 className="text-xl font-bold mb-2">{t.about.digital}</h3>
                <p className="text-muted text-[0.95rem] leading-relaxed">{t.about.digitalDesc}</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section id="technology" className="py-24 bg-light">
        <div className="w-full max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">{t.about.advancedTech}</h2>
          <p className="max-w-[600px] mx-auto mt-4 mb-16 text-muted text-lg">{t.about.advancedTechDesc}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-2xl border border-gray-200 hover-card">
              <div className="w-16 h-16 bg-light rounded-full flex items-center justify-center text-2xl mx-auto mb-6 text-primary">🖨️</div>
              <h3 className="font-bold text-xl mb-4">{t.about.cbct}</h3>
              <p className="text-muted text-[0.95rem] leading-relaxed">{t.about.cbctDesc}</p>
            </div>
            <div className="bg-white p-10 rounded-2xl border border-gray-200 hover-card">
              <div className="w-16 h-16 bg-light rounded-full flex items-center justify-center text-2xl mx-auto mb-6 text-primary">⚡</div>
              <h3 className="font-bold text-xl mb-4">{t.about.laser}</h3>
              <p className="text-muted text-[0.95rem] leading-relaxed">{t.about.laserDesc}</p>
            </div>
            <div className="bg-white p-10 rounded-2xl border border-gray-200 hover-card">
              <div className="w-16 h-16 bg-light rounded-full flex items-center justify-center text-2xl mx-auto mb-6 text-primary">🧠</div>
              <h3 className="font-bold text-xl mb-4">{t.about.ai}</h3>
              <p className="text-muted text-[0.95rem] leading-relaxed">{t.about.aiDesc}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="w-full max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-3xl font-bold mb-10">{t.about.patientFirst}</h2>
            
            <div className="flex gap-6 items-start mb-8 hover-card p-4 -ms-4 rounded-xl">
              <div className="w-12 h-12 bg-teal-50 text-primary rounded shrink-0 flex items-center justify-center text-xl">🛡️</div>
              <div>
                <h4 className="font-bold text-lg mb-2">{t.about.compassionate}</h4>
                <p className="text-muted text-[0.9rem]">{t.about.compassionateDesc}</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start mb-8 hover-card p-4 -ms-4 rounded-xl">
              <div className="w-12 h-12 bg-teal-50 text-primary rounded shrink-0 flex items-center justify-center text-xl">💳</div>
              <div>
                <h4 className="font-bold text-lg mb-2">{t.about.transparent}</h4>
                <p className="text-muted text-[0.9rem]">{t.about.transparentDesc}</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start hover-card p-4 -ms-4 rounded-xl">
              <div className="w-12 h-12 bg-teal-50 text-primary rounded shrink-0 flex items-center justify-center text-xl">🕒</div>
              <div>
                <h4 className="font-bold text-lg mb-2">{t.about.personalized}</h4>
                <p className="text-muted text-[0.9rem]">{t.about.personalizedDesc}</p>
              </div>
            </div>
          </div>
          
          <div className="relative h-[300px] md:h-[400px]">
            <img src="https://images.unsplash.com/photo-1598256989768-e4eb2eabdc54?auto=format&fit=crop&w=400&q=80" alt="Dentist consult" className="absolute top-0 start-0 w-[60%] h-[200px] md:h-[280px] object-cover rounded-2xl shadow-xl z-20" />
            <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=400&q=80" alt="Dental tools" className="absolute bottom-0 end-0 w-[60%] h-[200px] md:h-[280px] object-cover rounded-2xl shadow-xl z-10" />
          </div>

        </div>
      </section>

      <section className="py-24 bg-light">
        <div className="w-full max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">{t.about.meetExperts}</h2>
          <p className="max-w-[600px] mx-auto mt-4 mb-16 text-muted text-lg">{t.about.meetExpertsDesc}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 text-start hover-card group">
              <div className="overflow-hidden">
                <img src="/images/dr_zaidi.png" alt={t.about.drZaidi} className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl">{t.about.drZaidi}</h3>
                <p className="font-semibold text-[0.85rem] text-primary mt-1">{t.about.drZaidiRole}</p>
                <p className="mt-4 text-muted text-[0.9rem] leading-relaxed">{t.about.drZaidiDesc}</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 text-start hover-card group">
              <div className="overflow-hidden">
                <img src="/images/dr_ahmed.png" alt={t.about.drAhmed} className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl">{t.about.drAhmed}</h3>
                <p className="font-semibold text-[0.85rem] text-primary mt-1">{t.about.drAhmedRole}</p>
                <p className="mt-4 text-muted text-[0.9rem] leading-relaxed">{t.about.drAhmedDesc}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 text-start hover-card group">
              <div className="overflow-hidden">
                <img src="/images/dr_fatima.png" alt={t.about.drFatima} className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl">{t.about.drFatima}</h3>
                <p className="font-semibold text-[0.85rem] text-primary mt-1">{t.about.drFatimaRole}</p>
                <p className="mt-4 text-muted text-[0.9rem] leading-relaxed">{t.about.drFatimaDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
