/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Craftsmanship from './components/Craftsmanship';
import WoodExplorer from './components/WoodExplorer';
import ConsultationForm from './components/ConsultationForm';
import Footer from './components/Footer';
import { Language } from './types';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  // Default to Arabic as requested by prompt style "تصميم واجهة مستخدم... لبراند أثاث فاخر اسمه نجار"
  const [lang, setLang] = useState<Language>('ar');
  const [prefilledInterest, setPrefilledInterest] = useState<string>('');

  // Dynamically update document direction and language code for full accessibility
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    // Switch global body font depending on the active language
    if (lang === 'ar') {
      document.body.style.fontFamily = 'var(--font-arabic)';
    } else {
      document.body.style.fontFamily = 'var(--font-sans)';
    }
  }, [lang]);

  const handleInquireItem = (itemName: string) => {
    setPrefilledInterest(itemName);
  };

  return (
    <div 
      className={`min-h-screen bg-[#fdfbf7] text-neutral-800 transition-colors duration-500 overflow-x-hidden ${
        lang === 'ar' ? 'font-arabic' : 'font-sans'
      }`}
      id="app-root-wrapper"
    >
      {/* Dynamic Header / Navigation */}
      <Navbar lang={lang} setLang={setLang} />

      {/* Hero Presentation */}
      <Hero lang={lang} />

      {/* Featured Collections Gallery */}
      <Collections lang={lang} onInquireItem={handleInquireItem} />

      {/* Core Commitment to Craftsmanship */}
      <Craftsmanship lang={lang} />

      {/* Interactive Wood Essence Configurator */}
      <WoodExplorer lang={lang} />

      {/* Bespoke Private Consultation Request form */}
      <ConsultationForm 
        lang={lang} 
        prefilledInterest={prefilledInterest}
        setPrefilledInterest={setPrefilledInterest}
      />

      {/* Footer & Contact Coordinates */}
      <Footer lang={lang} />
      <WhatsAppButton />
    </div>
  );
}

