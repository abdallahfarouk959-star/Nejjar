import React, { useState } from 'react';
import { Sparkles, MoveRight, MoveLeft } from 'lucide-react';
import { Language, CollectionItem } from '../types';
import { TRANSLATIONS, COLLECTION_ITEMS } from '../data';

interface CollectionsProps {
  lang: Language;
  onInquireItem: (itemName: string) => void;
}

export default function Collections({ lang, onInquireItem }: CollectionsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<CollectionItem | null>(null);
  const t = TRANSLATIONS[lang];

  // Map category keys
  const categories = [
    { key: 'all', label: t.filterAll },
    { key: 'Bedrooms', label: t.filterBed },
    { key: 'Living Rooms', label: t.filterLiving },
    { key: 'Dining Tables', label: t.filterDining },
  ];

  // Filter items
  const filteredItems = COLLECTION_ITEMS.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category.en === activeCategory;
  });

  const handleInquiry = (item: CollectionItem) => {
    const itemTitle = lang === 'ar' ? item.title.ar : item.title.en;
    onInquireItem(itemTitle);
    
    // Smooth scroll to consultation form
    const consultSection = document.getElementById('consultation');
    if (consultSection) {
      consultSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="collections"
      className="py-24 md:py-32 bg-[#FDFCF8] border-t border-[#1A1A1A]/10"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16" id="collections-header">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A1A1A]/5 border border-[#1A1A1A]/10 rounded-none text-[#1A1A1A]">
            <Sparkles className="w-3 h-3 text-[#A67C52]" />
            <span className={`text-[10px] tracking-widest uppercase font-semibold ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
              {lang === 'ar' ? 'كتالوج الفخامة' : 'Exclusive Catalog'}
            </span>
          </div>
          <h2 className={`text-3xl md:text-4xl text-neutral-900 font-extrabold ${lang === 'ar' ? 'font-arabic' : 'font-serif'}`}>
            {t.collectionsTitle}
          </h2>
          <p className={`text-neutral-500 text-sm md:text-base leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-sans font-light'}`}>
            {t.collectionsSubtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 border-b border-[#1A1A1A]/10 pb-6" id="collections-filters">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 rounded-none cursor-pointer ${
                activeCategory === cat.key
                  ? 'bg-[#1A1A1A] text-[#FDFCF8] shadow-xs'
                  : 'bg-transparent text-neutral-600 hover:text-neutral-900 hover:bg-[#1A1A1A]/5 border border-transparent'
              } ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="collections-grid">
          {filteredItems.map((item) => {
            const currentTitle = lang === 'ar' ? item.title.ar : item.title.en;
            const currentCategory = lang === 'ar' ? item.category.ar : item.category.en;
            const currentDescription = lang === 'ar' ? item.description.ar : item.description.en;

            return (
              <div
                key={item.id}
                className="group bg-[#FDFCF8] overflow-hidden border border-[#1A1A1A]/10 hover:border-[#1A1A1A]/40 transition-all duration-500 flex flex-col justify-between shadow-xs relative rounded-none"
                id={`product-card-${item.id}`}
              >
                {/* Image Wrap */}
                <div className="relative overflow-hidden aspect-4/3 bg-neutral-100 rounded-none">
                  <img
                    src={item.image}
                    alt={currentTitle}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category Pill Over Image */}
                  <span className={`absolute top-4 ${lang === 'ar' ? 'right-4' : 'left-4'} px-2.5 py-1 bg-[#FDFCF8]/95 text-[#1A1A1A] text-[10px] font-bold tracking-wider uppercase border border-[#1A1A1A]/10 rounded-none ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
                    {currentCategory}
                  </span>
                </div>

                {/* Content Block */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-[#FDFCF8] group-hover:bg-[#F5F2ED] transition-all duration-500">
                  <div className="space-y-2">
                    {/* Title & Price Row */}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className={`text-lg md:text-xl text-neutral-900 font-bold leading-snug group-hover:text-[#A67C52] transition-colors ${lang === 'ar' ? 'font-arabic' : 'font-serif'}`}>
                        {currentTitle}
                      </h3>
                      {item.price && (
                        <span className="font-serif font-bold text-sm text-[#A67C52] whitespace-nowrap bg-[#A67C52]/5 px-2 py-1 border border-[#A67C52]/10 rounded-none">
                          {item.price}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className={`text-xs text-neutral-500 leading-relaxed line-clamp-3 ${lang === 'ar' ? 'font-arabic' : 'font-sans font-light'}`}>
                      {currentDescription}
                    </p>
                  </div>

                  {/* Specifications and Details */}
                  {item.dimensions && (
                    <div className="pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between text-[10px] text-neutral-400 font-semibold uppercase">
                      <span className={lang === 'ar' ? 'font-arabic' : 'font-sans'}>
                        {t.dimensionsLabel}
                      </span>
                      <span className="font-mono">
                        {item.dimensions}
                      </span>
                    </div>
                  )}

                  {/* Dynamic CTA */}
                  <button
                    onClick={() => handleInquiry(item)}
                    className={`w-full py-3 mt-4 text-xs font-semibold border border-[#1A1A1A]/20 text-[#1A1A1A] hover:border-[#A67C52] hover:bg-[#A67C52] hover:text-[#FDFCF8] transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer rounded-none ${
                      lang === 'ar' ? 'font-arabic' : 'font-sans tracking-widest uppercase'
                    }`}
                  >
                    <span>{t.viewDetails}</span>
                    {lang === 'ar' ? <MoveLeft className="w-3.5 h-3.5" /> : <MoveRight className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom trust statement */}
        <div className="mt-16 text-center border-t border-[#1A1A1A]/10 pt-10" id="collections-trust">
          <p className={`text-neutral-500 text-xs flex items-center justify-center gap-2 ${lang === 'ar' ? 'font-arabic' : 'font-sans font-light'}`}>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#A67C52]"></span>
            {lang === 'ar' 
              ? 'كل قطعة تأتي مصحوبة بشهادة أصالة وعقد ضمان لمدة 10 سنوات ضد عيوب التصنيع.' 
              : 'Every piece is delivered with a certified certificate of authenticity and a 10-year craft warranty.'}
          </p>
        </div>

      </div>
    </section>
  );
}
