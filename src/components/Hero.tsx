import React from 'react';
import { Sparkles, ArrowDown, ChevronRight, ChevronLeft } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface HeroProps {
  lang: Language;
}

export default function Hero({ lang }: HeroProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 md:pt-32 pb-16 overflow-hidden bg-[#FDFCF8]"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Decorative luxury architectural background lines */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none select-none">
        <div className="absolute top-1/4 left-10 w-[1px] h-96 bg-[#A67C52]"></div>
        <div className="absolute bottom-10 right-1/4 w-96 h-[1px] bg-[#A67C52]"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 border border-[#A67C52]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Text Content (Columns 1-6) */}
          <div className="lg:col-span-6 space-y-8 text-right lg:text-start" id="hero-content">
            
            {/* Premium tag */}
            <div className={`inline-flex items-center gap-2 px-3 py-1 bg-[#1A1A1A]/5 border border-[#1A1A1A]/10 text-[#1A1A1A] font-medium rounded-none ${lang === 'ar' ? 'font-arabic text-xs' : 'font-sans text-[10px] tracking-widest uppercase'}`} id="hero-tag">
              <Sparkles className="w-3.5 h-3.5 text-[#A67C52]" />
              <span>{t.uspDesign}</span>
            </div>

            {/* Main Title */}
            <div className="space-y-4">
              <h1 
                className={`text-4xl sm:text-5xl lg:text-6xl text-neutral-900 leading-[1.2] lg:leading-[1.15] font-extrabold ${
                  lang === 'ar' 
                    ? 'font-arabic text-neutral-900 tracking-normal' 
                    : 'font-serif tracking-tight'
                }`}
                id="hero-main-title"
              >
                {lang === 'ar' ? (
                  <>
                    نجار <span className="text-[#A67C52] font-normal block mt-1">نصنع المستقبل من جوهر الخشب</span>
                  </>
                ) : (
                  <>
                    Najjar <span className="text-[#A67C52] font-serif font-light block mt-1 italic">Crafting the Future from the Essence of Wood</span>
                  </>
                )}
              </h1>
              
              {/* Description */}
              <p 
                className={`text-base sm:text-lg text-neutral-600 max-w-xl leading-relaxed ${
                  lang === 'ar' ? 'font-arabic' : 'font-sans font-light'
                }`}
                id="hero-sub-description"
              >
                {t.heroSubtitle}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start" id="hero-cta-group">
              <a
                href="#collections"
                className={`w-full sm:w-auto bg-[#1A1A1A] text-[#FDFCF8] hover:bg-[#A67C52] hover:text-[#FDFCF8] px-8 py-4 text-sm font-medium transition-all duration-500 rounded-none flex items-center justify-center gap-2 border border-[#1A1A1A] hover:border-[#A67C52] ${
                  lang === 'ar' ? 'font-arabic' : 'font-sans tracking-wider uppercase'
                }`}
                id="hero-primary-cta"
              >
                <span>{t.ctaExplore}</span>
                {lang === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </a>
              
              <a
                href="#consultation"
                className={`w-full sm:w-auto bg-transparent text-[#1A1A1A] hover:bg-[#1A1A1A]/5 px-8 py-4 text-sm font-medium transition-all duration-500 border border-[#1A1A1A]/30 hover:border-[#1A1A1A] flex items-center justify-center gap-2 rounded-none ${
                  lang === 'ar' ? 'font-arabic' : 'font-sans tracking-wider uppercase'
                }`}
                id="hero-secondary-cta"
              >
                <span>{t.ctaConsultation}</span>
              </a>
            </div>

            {/* High-end USPS beneath buttons */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#1A1A1A]/10" id="hero-usps">
              <div className="space-y-1">
                <span className="text-[#A67C52] text-sm md:text-base font-bold">01</span>
                <p className={`text-[11px] md:text-xs text-neutral-500 font-semibold uppercase ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                  {t.uspWood}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-[#A67C52] text-sm md:text-base font-bold">02</span>
                <p className={`text-[11px] md:text-xs text-neutral-500 font-semibold uppercase ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                  {t.uspCraft}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-[#A67C52] text-sm md:text-base font-bold">03</span>
                <p className={`text-[11px] md:text-xs text-neutral-500 font-semibold uppercase ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                  {t.uspDesign}
                </p>
              </div>
            </div>

          </div>

          {/* Hero Image Block (Columns 7-12) */}
          <div className="lg:col-span-6 relative flex justify-center" id="hero-image-block">
            {/* Elegant outer frames / lines */}
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-[#A67C52]"></div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-[#A67C52]"></div>
            <div className="absolute inset-4 border border-[#1A1A1A]/10 pointer-events-none"></div>

            {/* Main high quality sunlit dining room image */}
            <div className="relative overflow-hidden w-full h-[350px] sm:h-[450px] lg:h-[500px] border border-[#1A1A1A]/10 bg-neutral-100 rounded-none">
              <img
                src="https://images.unsplash.com/photo-1577140917170-285929fb55b7?q=80&w=1200&auto=format&fit=crop"
                alt="Najjar Modern Wooden Dining Table in sunlit room"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
                id="hero-main-img"
              />
              {/* Warm Golden overlay on the corner */}
              <div className="absolute bottom-4 left-4 bg-[#FDFCF8] p-4 border border-[#1A1A1A]/10 shadow-sm max-w-[200px] hidden sm:block">
                <p className="font-serif text-[#A67C52] font-bold text-lg">Solid Ash</p>
                <p className={`text-[10px] text-neutral-500 mt-0.5 ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                  Hand-buffered with natural linseed wax
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Scroll down mouse indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity hidden md:flex" id="scroll-indicator">
          <a href="#collections" className="flex flex-col items-center gap-1 cursor-pointer">
            <span className={`text-[10px] tracking-widest uppercase font-medium text-neutral-500 ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
              {lang === 'ar' ? 'تصفح' : 'Scroll'}
            </span>
            <div className="w-5 h-8 border-2 border-neutral-400 rounded-full flex justify-center pt-1.5">
              <div className="w-1 h-1.5 bg-[#A67C52] rounded-full animate-bounce"></div>
            </div>
          </a>
        </div>

      </div>
    </section>
  );
}
