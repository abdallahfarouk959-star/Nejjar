import React from 'react';
import { Hammer, Sparkles, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { TRANSLATIONS, CRAFT_FEATURES } from '../data';

interface CraftsmanshipProps {
  lang: Language;
}

export default function Craftsmanship({ lang }: CraftsmanshipProps) {
  const t = TRANSLATIONS[lang];

  // Map icon component strings to Lucide components
  const getIcon = (name: string) => {
    switch (name) {
      case 'Hammer':
        return <Hammer className="w-6 h-6 text-[#A67C52]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#A67C52]" />;
      case 'Leaf':
        return <Leaf className="w-6 h-6 text-[#A67C52]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#A67C52]" />;
    }
  };

  return (
    <section
      id="craft"
      className="py-24 md:py-32 bg-[#FDFCF8] overflow-hidden border-t border-[#1A1A1A]/10"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Photos of artisans working (Columns 1-6) */}
          <motion.div 
            className="lg:col-span-6 relative" id="craft-images-grid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Background design accents */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#1A1A1A]/5 -z-10 rounded-none blur-xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#A67C52]/5 -z-10 rounded-none blur-xl"></div>

            <div className="grid grid-cols-12 gap-4">
              {/* Image 1: Overall carpenter wood workshop (Main) */}
              <div className="col-span-8 relative group overflow-hidden border border-[#1A1A1A]/10 shadow-lg rounded-none">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop"
                  alt="Carpenter handcrafting fine wood in workshop"
                  className="w-full h-[320px] object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  id="craft-main-img"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-xs font-serif italic">The precision of hands</span>
                </div>
              </div>

              {/* Image 2: Fine details of wood carvings/shavings */}
              <div className="col-span-4 self-end space-y-4">
                <div className="group overflow-hidden border border-[#1A1A1A]/10 shadow-xs bg-neutral-100 rounded-none">
                  <img
                    src="https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=400&auto=format&fit=crop"
                    alt="Woodwork carvings close up"
                    className="w-full h-[150px] object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    id="craft-detail-img-1"
                    loading="lazy"
                  />
                </div>
                {/* Image 3: Raw wood grain timber stacked */}
                <div className="group overflow-hidden border border-[#1A1A1A]/10 shadow-xs bg-neutral-100 rounded-none">
                  <img
                    src="https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?q=80&w=400&auto=format&fit=crop"
                    alt="Finest logs in workshop"
                    className="w-full h-[130px] object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    id="craft-detail-img-2"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Overlapping Floating Quote Badge */}
            <motion.div 
              className={`absolute bottom-6 ${lang === 'ar' ? '-right-6' : '-left-6'} bg-[#1A1A1A] text-[#FDFCF8] p-6 shadow-2xl max-w-xs border-l-4 border-[#A67C52] rounded-none hidden sm:block`} 
              id="craft-quote-box"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <p className={`text-xs italic leading-relaxed text-neutral-300 ${lang === 'ar' ? 'font-arabic' : 'font-serif'}`}>
                {lang === 'ar' 
                  ? '"إننا لا تشكل الخشب، بل نصغي لما يرغب أن يكون عليه."'
                  : '"We do not shape the wood; we simply listen to what it wishes to become."'}
              </p>
              <p className="text-[10px] text-[#A67C52] mt-3 font-semibold tracking-wider uppercase">
                {lang === 'ar' ? 'أبو محمد - كبير النجارين' : 'Master Carpenter'}
              </p>
            </motion.div>
          </motion.div>

          {/* Craft commitment details (Columns 7-12) */}
          <motion.div 
            className="lg:col-span-6 space-y-8 text-right lg:text-start" id="craft-text-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="space-y-4">
              <span className={`text-[#A67C52] text-xs font-bold tracking-widest uppercase ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                {lang === 'ar' ? 'فلسفة الصنع والتشكيل' : 'Atelier Philosophy'}
              </span>
              <h2 className={`text-3xl md:text-4xl text-neutral-900 font-extrabold leading-tight ${lang === 'ar' ? 'font-arabic' : 'font-serif'}`}>
                {t.craftTitle}
              </h2>
              <p className={`text-[#A67C52] text-sm italic font-medium leading-relaxed max-w-xl ${lang === 'ar' ? 'font-arabic' : 'font-serif'}`}>
                {t.craftSubtitle}
              </p>
            </div>

            {/* Paragraphs */}
            <div className={`space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-sans font-light'}`}>
              <p>{t.craftDesc1}</p>
              <p>{t.craftDesc2}</p>
            </div>

            {/* Features list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#1A1A1A]/10" id="craft-features-list">
              {CRAFT_FEATURES.map((feature, index) => (
                <motion.div 
                  key={feature.id} 
                  className="space-y-3" id={`craft-feature-${feature.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (index * 0.1), duration: 0.5 }}
                >
                  <div className={`flex justify-center lg:justify-start`}>
                    <div className="p-2 bg-[#1A1A1A]/5 border border-[#1A1A1A]/10 rounded-none w-fit transition-colors duration-300 hover:bg-[#A67C52]/10 hover:border-[#A67C52]/30">
                      {getIcon(feature.iconName)}
                    </div>
                  </div>
                  <h4 className={`text-sm text-neutral-900 font-bold ${lang === 'ar' ? 'font-arabic' : 'font-serif'}`}>
                    {lang === 'ar' ? feature.title.ar : feature.title.en}
                  </h4>
                  <p className={`text-xs text-neutral-500 leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-sans font-light'}`}>
                    {lang === 'ar' ? feature.description.ar : feature.description.en}
                  </p>
                </motion.div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}