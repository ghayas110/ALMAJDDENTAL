'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <section className="py-16 md:py-24 bg-light overflow-hidden">
        <div className="w-full max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-8 items-center">
          <div className="animate-fade-in">
            <span className="badge">{t.home.badge}</span>
            <h1 className="text-[2.5rem] sm:text-[3.5rem] leading-[1.1] font-bold mt-4 mb-6 tracking-tight">{t.home.heroTitle1}<br/><span className="text-primary">{t.home.heroTitle2}</span></h1>
            <p className="text-[1.1rem] text-muted max-w-[90%]">
              {t.home.heroDesc}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link href="/contact" className="btn btn-primary">{t.home.bookConsultation}</Link>
              <Link href="/services" className="btn btn-secondary">{t.home.ourServices}</Link>
            </div>
            
            <div className="mt-8">
              <div className="flex mb-2">
                <div className="w-8 h-8 rounded-full bg-white border-2 border-light flex items-center justify-center text-[0.8rem] -ms-2 first:ms-0 z-30 relative">🧑</div>
                <div className="w-8 h-8 rounded-full bg-white border-2 border-light flex items-center justify-center text-[0.8rem] -ms-2 z-20 relative">👩</div>
                <div className="w-8 h-8 rounded-full bg-white border-2 border-light flex items-center justify-center text-[0.8rem] -ms-2 z-10 relative">👨</div>
              </div>
              <p className="text-[0.85rem] text-muted"><strong>{t.home.rating}</strong> {t.home.reviews}</p>
            </div>
          </div>
          
          <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80" alt="Modern dental clinic room" className="w-full aspect-[4/3] object-cover block" />
              <div className="absolute -bottom-4 left-8 bg-white py-4 px-6 rounded-lg shadow-xl flex items-center gap-4 z-10 hover-card">
                <div>
                  <span className="block text-[0.75rem] text-primary font-bold uppercase">{t.home.nextAvailable}</span>
                  <strong>{t.home.tomorrow9am}</strong>
                </div>
                <div className="text-xl">📅</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 border-y border-gray-200 bg-light">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-4 hover-card">
              <h2 className="text-[2.5rem] font-bold text-primary mb-2">{t.home.statsHappyPatientsNum}</h2>
              <p className="text-muted font-medium text-[0.95rem]">{t.home.statsHappyPatients}</p>
            </div>
            <div className="p-4 hover-card">
              <h2 className="text-[2.5rem] font-bold text-primary mb-2">{t.home.statsExperienceNum}</h2>
              <p className="text-muted font-medium text-[0.95rem]">{t.home.statsExperience}</p>
            </div>
            <div className="p-4 hover-card">
              <h2 className="text-[2.5rem] font-bold text-primary mb-2">{t.home.statsSpecialistsNum}</h2>
              <p className="text-muted font-medium text-[0.95rem]">{t.home.statsSpecialists}</p>
            </div>
            <div className="p-4 hover-card">
              <h2 className="text-[2.5rem] font-bold text-primary mb-2">{t.home.statsEmergencyNum}</h2>
              <p className="text-muted font-medium text-[0.95rem]">{t.home.statsEmergency}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="badge">{t.home.whatWeDo}</span>
              <h2 className="text-3xl font-bold">{t.home.comprehensiveCare}</h2>
            </div>
            <Link href="/services" className="font-semibold text-primary hover:underline">{t.home.viewAllServices}</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            <div className="bg-white border border-gray-200 p-8 rounded-2xl flex flex-col h-full hover-card">
              <div className="w-12 h-12 bg-light rounded-lg flex items-center justify-center text-2xl mb-6 text-primary">🦷</div>
              <h3 className="font-bold text-lg mb-4">{t.home.generalDentistry}</h3>
              <p className="text-muted flex-grow text-[0.95rem]">{t.home.generalDentistryDesc}</p>
              <Link href="/services/general" className="inline-block text-primary font-semibold text-[0.9rem] mt-4">{t.home.learnMore}</Link>
            </div>
            <div className="bg-white border border-gray-200 p-8 rounded-2xl flex flex-col h-full hover-card">
              <div className="w-12 h-12 bg-light rounded-lg flex items-center justify-center text-2xl mb-6 text-primary">✨</div>
              <h3 className="font-bold text-lg mb-4">{t.home.cosmeticSurgery}</h3>
              <p className="text-muted flex-grow text-[0.95rem]">{t.home.cosmeticSurgeryDesc}</p>
              <Link href="/services/cosmetic" className="inline-block text-primary font-semibold text-[0.9rem] mt-4">{t.home.learnMore}</Link>
            </div>
            <div className="bg-white border border-gray-200 p-8 rounded-2xl flex flex-col h-full hover-card">
              <div className="w-12 h-12 bg-light rounded-lg flex items-center justify-center text-2xl mb-6 text-primary">🪥</div>
              <h3 className="font-bold text-lg mb-4">{t.home.orthodontics}</h3>
              <p className="text-muted flex-grow text-[0.95rem]">{t.home.orthodonticsDesc}</p>
              <Link href="/services/orthodontics" className="inline-block text-primary font-semibold text-[0.9rem] mt-4">{t.home.learnMore}</Link>
            </div>
            <div className="bg-white border border-gray-200 p-8 rounded-2xl flex flex-col h-full hover-card">
              <div className="w-12 h-12 bg-light rounded-lg flex items-center justify-center text-2xl mb-6 text-primary">🌟</div>
              <h3 className="font-bold text-lg mb-4">{t.home.teethWhitening}</h3>
              <p className="text-muted flex-grow text-[0.95rem]">{t.home.teethWhiteningDesc}</p>
              <Link href="/services/cosmetic" className="inline-block text-primary font-semibold text-[0.9rem] mt-4">{t.home.learnMore}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate text-white py-20">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <span className="badge">{t.home.testimonials}</span>
              <h2 className="text-3xl font-bold text-white">{t.home.whatPatientsSay}</h2>
              <p className="mt-4 text-white/70">{t.home.testimonialsDesc}</p>
              <div className="flex gap-4 mt-8">
                <button className="w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center transition-all hover-card hover:bg-white/10">←</button>
                <button className="w-10 h-10 rounded-full bg-primary border border-primary text-white flex items-center justify-center transition-all hover-card">→</button>
              </div>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-10 rounded-2xl hover-card">
              <div className="text-sm mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-[1.1rem] italic mb-6 text-white/90">{t.home.testimonial1}</p>
              <div className="flex items-center gap-4 mt-8">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-[0.9rem] bg-teal-500">JS</div>
                <div>
                  <strong className="block text-[0.95rem] text-white">{t.home.testimonial1Name}</strong>
                  <span className="text-[0.8rem] text-white/60">{t.home.testimonial1Role}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-10 rounded-2xl hover-card">
              <div className="text-sm mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-[1.1rem] italic mb-6 text-white/90">{t.home.testimonial2}</p>
              <div className="flex items-center gap-4 mt-8">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-[0.9rem] bg-pink-500">SA</div>
                <div>
                  <strong className="block text-[0.95rem] text-white">{t.home.testimonial2Name}</strong>
                  <span className="text-[0.8rem] text-white/60">{t.home.testimonial2Role}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          <div className="bg-primary rounded-[24px] py-16 px-8 text-center text-white" style={{backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%)'}}>
            <h2 className="text-3xl sm:text-5xl font-bold text-white leading-tight">{t.home.ctaTitle1}<br/>{t.home.ctaTitle2}</h2>
            <p className="text-white/90 max-w-[600px] mx-auto mt-4">
              {t.home.ctaDesc}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              <Link href="/contact" className="btn btn-secondary">{t.home.bookNow}</Link>
              <Link href="/contact" className="btn border border-white/30 text-white hover:bg-white/10">{t.home.contactSupport}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
