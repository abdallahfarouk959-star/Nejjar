import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, PhoneCall } from 'lucide-react';
import Logo from './Logo';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: t.navHome, href: '#home' },
    { name: t.navCollections, href: '#collections' },
    { name: t.navAbout, href: '#craft' },
    { name: t.navEssences, href: '#essences' },
    { name: t.navContact, href: '#contact' },
  ];

  const toggleLanguage = () => {
    setLang(lang === 'ar' ? 'en' : 'ar');
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FDFCF8]/95 backdrop-blur-md border-b border-[#1A1A1A]/10 py-3 shadow-xs'
          : 'bg-transparent py-6'
      }`}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      id="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo (Left) */}
          <div className="flex-shrink-0">
            <a href="#home" className="block" id="nav-logo-link">
              <Logo size="md" showText={true} />
            </a>
          </div>

          {/* Desktop Navigation Menu (Right) */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6 lg:gap-8">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className={`font-medium transition-all duration-300 relative py-1 group ${
                    lang === 'ar' 
                      ? 'font-arabic text-sm text-[#1A1A1A] hover:text-[#A67C52]' 
                      : 'font-sans text-[13px] tracking-widest uppercase text-[#1A1A1A]/80 hover:text-[#A67C52]'
                  }`}
                >
                  {item.name}
                  {/* Subtle hover underline */}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#1A1A1A] transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* Split Divider */}
            <div className="h-6 w-[1px] bg-[#1A1A1A]/10"></div>

            {/* Language Toggle and CTAs */}
            <div className="flex items-center gap-4">
              {/* Language Switch Button */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-none border border-[#1A1A1A]/15 text-[#1A1A1A] hover:bg-[#F5F2ED] hover:border-[#A67C52]/50 transition-all duration-300 cursor-pointer text-[11px] font-bold"
                id="language-toggle-btn"
                title={lang === 'ar' ? 'Switch to English' : 'تغيير إلى العربية'}
              >
                <Globe className="w-3.5 h-3.5 text-[#A67C52]" />
                <span className={lang === 'ar' ? 'font-sans' : 'font-arabic text-xs'}>
                  {lang === 'ar' ? 'English' : 'العربية'}
                </span>
              </button>

              {/* Consultation Quick Call Button */}
              <a
                href="#consultation"
                className="editorial-btn bg-[#1A1A1A] text-[#FDFCF8] hover:bg-[#A67C52] hover:text-[#FDFCF8] px-5 py-2.5 rounded-none transition-all duration-500 text-xs tracking-wider uppercase font-medium flex items-center gap-1.5 border border-[#1A1A1A] hover:border-[#A67C52]"
                id="nav-consult-btn"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span className={lang === 'ar' ? 'font-arabic text-xs' : 'font-sans'}>
                  {lang === 'ar' ? 'طلب استشارة' : 'Book Session'}
                </span>
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
            {/* Language Toggle (Always accessible on Mobile too) */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2.5 py-1 rounded-none border border-[#1A1A1A]/15 text-[#1A1A1A] text-xs font-bold"
              id="mobile-language-toggle"
            >
              <Globe className="w-3.5 h-3.5 text-[#A67C52]" />
              <span className={lang === 'ar' ? 'font-sans text-[10px]' : 'font-arabic text-[10px]'}>
                {lang === 'ar' ? 'EN' : 'عربي'}
              </span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-none text-[#1A1A1A] hover:text-[#A67C52] focus:outline-hidden cursor-pointer"
              aria-expanded="false"
              id="mobile-menu-toggle-btn"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        } bg-[#FDFCF8] border-b border-[#1A1A1A]/10`}
        id="mobile-menu-drawer"
      >
        <div className="px-4 pt-2 pb-6 space-y-3 sm:px-3 text-center">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`block py-3 px-3 rounded-none transition-colors duration-300 border-b border-[#1A1A1A]/5 hover:bg-[#F5F2ED] ${
                lang === 'ar' 
                  ? 'font-arabic text-base hover:text-[#A67C52]' 
                  : 'font-sans text-sm tracking-widest uppercase text-[#1A1A1A] hover:text-[#A67C52]'
              }`}
            >
              {item.name}
            </a>
          ))}
          <div className="pt-4 flex justify-center">
            <a
              href="#consultation"
              onClick={() => setIsOpen(false)}
              className="w-full bg-[#1A1A1A] text-[#FDFCF8] hover:bg-[#A67C52] hover:text-[#FDFCF8] py-3 rounded-none transition-all duration-500 tracking-wider uppercase font-medium flex items-center justify-center gap-2 max-w-xs"
            >
              <PhoneCall className="w-4 h-4" />
              <span className={lang === 'ar' ? 'font-arabic' : 'font-sans text-xs'}>
                {t.ctaConsultation}
              </span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
