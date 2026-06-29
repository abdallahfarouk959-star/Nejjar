import React from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Award } from 'lucide-react';
import Logo from './Logo';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang];

  return (
    <footer
      id="contact"
      className="bg-[#FDFCF8] text-neutral-800 border-t border-[#1A1A1A]/10 pt-20 pb-12 relative overflow-hidden"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid: Logo | Info | Social */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start border-b border-[#1A1A1A]/10 pb-16">
          
          {/* Logo Block (Columns 1-5) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start space-y-6 text-center lg:text-start" id="footer-logo-block">
            <Logo size="lg" showText={true} />
            <p className={`text-xs text-neutral-500 max-w-sm leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-sans font-light'}`}>
              {t.footerDesign}
            </p>
          </div>

          {/* Contact Details (Columns 6-9) */}
          <div className="lg:col-span-4 space-y-6 text-center lg:text-start" id="footer-contact-block">
            <h4 className={`text-xs font-bold uppercase tracking-widest text-[#A67C52] border-b border-[#1A1A1A]/10 pb-3 ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
              {t.contactTitle}
            </h4>
            
            <ul className="space-y-4" id="footer-contact-list">
              {/* Address */}
              <li className="flex items-start gap-3 justify-center lg:justify-start">
                <MapPin className="w-5 h-5 text-[#A67C52] shrink-0 mt-0.5" />
                <span className={`text-xs text-neutral-600 leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                  {t.contactAddress}
                </span>
              </li>
              
              {/* Phone */}
              <li className="flex items-center gap-3 justify-center lg:justify-start">
                <Phone className="w-4 h-4 text-[#A67C52] shrink-0" />
                <a href={`tel:${t.contactPhone}`} className="text-xs text-neutral-600 hover:text-[#A67C52] font-mono transition-colors">
                  {t.contactPhone}
                </a>
              </li>

              {/* Email */}
              <li className="flex items-center gap-3 justify-center lg:justify-start">
                <Mail className="w-4 h-4 text-[#A67C52] shrink-0" />
                <a href={`mailto:${t.contactEmail}`} className="text-xs text-neutral-600 hover:text-[#A67C52] font-mono transition-colors">
                  {t.contactEmail}
                </a>
              </li>

              {/* Working Hours */}
              <li className="flex items-center gap-3 justify-center lg:justify-start">
                <Clock className="w-4 h-4 text-[#A67C52] shrink-0" />
                <span className={`text-xs text-neutral-600 ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                  {t.contactHours}
                </span>
              </li>
            </ul>
          </div>

          {/* Social Links & Newsletter (Columns 10-12) */}
          <div className="lg:col-span-3 space-y-6 text-center lg:text-start" id="footer-social-block">
            <h4 className={`text-xs font-bold uppercase tracking-widest text-[#A67C52] border-b border-[#1A1A1A]/10 pb-3 ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
              {lang === 'ar' ? 'حساباتنا الاجتماعية' : 'Social Atelier'}
            </h4>
            
            <p className={`text-xs text-neutral-500 leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-sans font-light'}`}>
              {lang === 'ar' 
                ? 'تابع كواليس ورشتنا الخشبية وأحدث تصاميمنا الحصرية عبر حساباتنا الرسمية.' 
                : 'Follow our workshop behind-the-scenes and exclusive collection launches.'}
            </p>

            <div className="flex items-center gap-4 justify-center lg:justify-start" id="footer-social-icons">
              <a
                href="#"
                className="p-2.5 rounded-none border border-neutral-300 text-neutral-600 hover:border-[#A67C52] hover:text-[#A67C52] hover:bg-[#1A1A1A]/5 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-none border border-neutral-300 text-neutral-600 hover:border-[#A67C52] hover:text-[#A67C52] hover:bg-[#1A1A1A]/5 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-none border border-neutral-300 text-neutral-600 hover:border-[#A67C52] hover:text-[#A67C52] hover:bg-[#1A1A1A]/5 transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2 flex items-center gap-2 justify-center lg:justify-start text-[10px] text-neutral-400 font-bold uppercase" id="footer-quality-stamp">
              <Award className="w-4 h-4 text-[#A67C52]" />
              <span>Certified Saudi Craftsmanship</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start" id="footer-copyright-row">
          <p className="text-[10px] text-neutral-500 tracking-wider">
            {t.footerCopyright}
          </p>
          <div className="flex items-center gap-4 text-[10px] text-neutral-400 font-semibold uppercase">
            <a href="#" className="hover:text-[#A67C52] transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-[#A67C52] transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
