import React, { useState } from 'react';
import { Compass, Globe, Sparkles, Feather, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Language, WoodEssence } from '../types';
import { TRANSLATIONS, WOOD_ESSENCES } from '../data';

interface WoodExplorerProps {
  lang: Language;
}

export default function WoodExplorer({ lang }: WoodExplorerProps) {
  const [selectedEssence, setSelectedEssence] = useState<WoodEssence>(WOOD_ESSENCES[0]);
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="essences"
      className="py-24 md:py-32 bg-[#FDFCF8] border-t border-[#1A1A1A]/10"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto space-y-4 mb-16" id="essences-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A1A1A]/5 border border-[#1A1A1A]/10 rounded-none text-[#1A1A1A]">
            <Compass className="w-3 h-3 text-[#A67C52]" />
            <span className={`text-[10px] tracking-widest uppercase font-semibold ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
              {lang === 'ar' ? 'الخامة والجوهر' : 'Material Mastery'}
            </span>
          </div>
          <h2 className={`text-3xl md:text-4xl text-neutral-900 font-extrabold ${lang === 'ar' ? 'font-arabic' : 'font-serif'}`}>
            {t.essenceTitle}
          </h2>
          <p className={`text-neutral-500 text-sm md:text-base leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-sans font-light'}`}>
            {t.essenceSubtitle}
          </p>
        </motion.div>

        {/* Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="essences-workspace">
          
          {/* Sidebar selector lists (Columns 1-4) */}
          <motion.div 
            className="lg:col-span-4 flex flex-col gap-4 justify-center" id="essences-selector-list"
            initial={{ opacity: 0, x: lang === 'ar' ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {WOOD_ESSENCES.map((essence) => {
              const currentName = lang === 'ar' ? essence.name.ar : essence.name.en;
              const isSelected = selectedEssence.id === essence.id;

              return (
                <button
                  key={essence.id}
                  onClick={() => setSelectedEssence(essence)}
                  className={`w-full p-5 text-start transition-all duration-300 border flex items-center justify-between group cursor-pointer rounded-none outline-none ${
                    isSelected
                      ? 'bg-[#1A1A1A] text-[#FDFCF8] border-[#1A1A1A] shadow-lg translate-x-1 lg:translate-x-2'
                      : 'bg-[#FDFCF8] text-neutral-800 border-[#1A1A1A]/15 hover:border-[#A67C52]/50 hover:bg-[#1A1A1A]/5'
                  }`}
                  id={`essence-btn-${essence.id}`}
                >
                  <div className="flex items-center gap-4">
                    {/* Visual color dot with thick border */}
                    <div
                      className="w-8 h-8 rounded-full border border-neutral-300 shadow-inner shrink-0"
                      style={{ backgroundColor: essence.hex }}
                    ></div>
                    <span className={`font-bold text-sm md:text-base ${lang === 'ar' ? 'font-arabic' : 'font-serif'}`}>
                      {currentName}
                    </span>
                  </div>
                  
                  {/* Small gold eye icon displayed on hover/active */}
                  <Eye className={`w-4 h-4 text-[#A67C52] transition-opacity duration-300 ${
                    isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`} />
                </button>
              );
            })}
          </motion.div>

          {/* Interactive details display block (Columns 5-12) */}
          <motion.div 
            className="lg:col-span-8 bg-[#FDFCF8] border border-[#1A1A1A]/10 p-8 sm:p-12 shadow-md relative overflow-hidden flex flex-col justify-between rounded-none" id="essence-details-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            
            {/* Elegant Background watermarks/organic curves */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 opacity-5 pointer-events-none transition-transform duration-1000 ease-in-out">
              {/* Dynamic decorative circular tree rings */}
              <div className="w-full h-full border-[6px] border-[#1A1A1A] rounded-full flex items-center justify-center">
                <div className="w-[80%] h-[80%] border-4 border-[#1A1A1A] rounded-full flex items-center justify-center">
                  <div className="w-[70%] h-[70%] border-2 border-[#1A1A1A] rounded-full flex items-center justify-center">
                    <div className="w-[50%] h-[50%] border-2 border-dashed border-[#1A1A1A] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Animate changes when a new wood essence is selected */}
            <AnimatePresence mode="wait">
              <motion.div 
                key={selectedEssence.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="h-full flex flex-col justify-between z-10 relative"
              >
                {/* Top header details */}
                <div className="space-y-6">
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1A1A1A]/15 pb-6">
                    <div>
                      <h3 className={`text-2xl sm:text-3xl text-neutral-900 font-extrabold ${lang === 'ar' ? 'font-arabic' : 'font-serif'}`}>
                        {lang === 'ar' ? selectedEssence.name.ar : selectedEssence.name.en}
                      </h3>
                      <div className="flex items-center gap-2 mt-2 text-neutral-500">
                        <Globe className="w-4 h-4 text-[#A67C52]" />
                        <span className={`text-xs font-semibold uppercase tracking-wider ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                          {t.essenceOrigin}: <strong className="text-neutral-700">{lang === 'ar' ? selectedEssence.origin.ar : selectedEssence.origin.en}</strong>
                        </span>
                      </div>
                    </div>
                    
                    {/* Wood sample circular color card */}
                    <div className="flex items-center gap-3 bg-[#1A1A1A]/5 p-3 border border-[#1A1A1A]/10 rounded-none w-fit">
                      <div
                        className="w-10 h-10 border border-neutral-400 shadow-md shrink-0 rounded-none transition-colors duration-500"
                        style={{ backgroundColor: selectedEssence.hex }}
                      ></div>
                      <div className="text-right sm:text-left leading-tight">
                        <p className="text-[10px] text-neutral-400 font-bold uppercase">Color Essence</p>
                        <p className="text-xs text-neutral-800 font-serif font-bold">{selectedEssence.color}</p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-4">
                    <p className={`text-sm sm:text-base text-neutral-600 leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-sans font-light'}`}>
                      {lang === 'ar' ? selectedEssence.description.ar : selectedEssence.description.en}
                    </p>
                  </div>

                </div>

                {/* Bottom details / specifications */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#1A1A1A]/15 mt-8" id="essence-meta-info">
                  
                  <div className="space-y-1.5" id="essence-grain">
                    <div className="flex items-center gap-1.5 text-neutral-400">
                      <Feather className="w-3.5 h-3.5 text-[#A67C52]" />
                      <span className={`text-[10px] font-bold tracking-wider uppercase ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                        {t.essenceGrain}
                      </span>
                    </div>
                    <p className={`text-xs text-neutral-800 font-medium ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                      {selectedEssence.grainPattern}
                    </p>
                  </div>

                  <div className="space-y-1.5" id="essence-integrity">
                    <div className="flex items-center gap-1.5 text-neutral-400">
                      <Sparkles className="w-3.5 h-3.5 text-[#A67C52]" />
                      <span className={`text-[10px] font-bold tracking-wider uppercase ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                        {lang === 'ar' ? 'العمر الافتراضي لمنتجاتنا' : 'Longevity standard'}
                      </span>
                    </div>
                    <p className={`text-xs text-neutral-800 font-medium ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                      {lang === 'ar' 
                        ? 'توريث لأجيال متعاقبة مع صيانة دورية بسيطة' 
                        : 'Heirloom durability meant to last generations with simple care.'}
                    </p>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>

          </motion.div>

        </div>

      </div>
    </section>
  );
}