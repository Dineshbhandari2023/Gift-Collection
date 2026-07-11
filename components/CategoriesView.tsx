'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import * as Icons from 'lucide-react';
import ProductCard from './ProductCard';
import Image from 'next/image';

interface CategoriesViewProps {
  onQuickView: (product: typeof PRODUCTS[0]) => void;
}

export default function CategoriesView({ onQuickView }: CategoriesViewProps) {
  const { lang, isMounted } = useApp();

  const t = TRANSLATIONS[lang];

  if (!isMounted) return null;

  // Helper to dynamically render Lucide icons by name
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-5 h-5 text-amber-500" />;
    }
    return <Icons.Gift className="w-5 h-5 text-amber-500" />;
  };

  const handleScrollToSection = (catId: string) => {
    const el = document.getElementById(`category-section-${catId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16" id="categories-view">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="font-mono text-[10px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-400">
          {lang === 'en' ? 'EXPLORE CURATED OCCASIONS' : 'अवसर विशेष संग्रहहरू'}
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 dark:text-stone-50 tracking-tight">
          {lang === 'en' ? 'Curated Gift Categories' : 'हाम्रा १२ विशेष वर्गीकरणहरू'}
        </h2>
        <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
          {lang === 'en'
            ? 'Whether celebrating eternal love, professional achievements, or festive blessings, explore our 12 tailored occasion guides meticulously hand-packed at Neupane Gift Collection.'
            : 'प्रेम, व्यावसायिक सफलता वा चाडपर्वको शुभकामना व्यक्त गर्न हाम्रा १२ फरक अवसरहरूका लागि तयार पारिएका उत्कृष्ट उपहारहरू हेर्नुहोस्।'}
        </p>
      </div>

      {/* 1. Interactive Index Bento Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" id="categories-index-grid">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            onClick={() => handleScrollToSection(cat.id)}
            className="group cursor-pointer p-4 bg-white dark:bg-stone-900 border border-stone-200/60 dark:border-stone-800 rounded-2xl shadow-sm hover:shadow-md hover:border-amber-300 dark:hover:border-amber-500/30 transition-all flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
              {renderIcon(cat.icon)}
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-bold text-xs text-stone-800 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-none truncate">
                {lang === 'en' ? cat.nameEn : cat.nameNp}
              </h3>
              <span className="text-[9px] font-mono text-stone-400 dark:text-stone-500 uppercase mt-1 block">
                {PRODUCTS.filter(p => p.categories.includes(cat.id)).length} {lang === 'en' ? 'GIFTS' : 'सामानहरू'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* 2. Sequential Category Sections */}
      <div className="space-y-20 pt-10" id="sequential-category-sections">
        {CATEGORIES.map((cat) => {
          // Filter products belonging to this category
          const categoryProducts = PRODUCTS.filter((p) => p.categories.includes(cat.id));

          return (
            <section
              key={cat.id}
              id={`category-section-${cat.id}`}
              className="scroll-mt-24 space-y-6"
            >
              {/* Category banner card */}
              <div className="relative h-60 sm:h-72 rounded-[28px] overflow-hidden shadow-md border border-stone-100 dark:border-stone-800">
                <Image
                  src={cat.bannerImage}
                  alt={lang === 'en' ? cat.nameEn : cat.nameNp}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  referrerPolicy="no-referrer"
                />
                {/* Dark gradient tint */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
                
                {/* Left top small icon badge */}
                <div className="absolute top-6 left-6 w-10 h-10 rounded-full bg-white/95 dark:bg-stone-900/95 backdrop-blur-sm flex items-center justify-center shadow-md">
                  {renderIcon(cat.icon)}
                </div>

                {/* Details layout inside banner */}
                <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 space-y-1.5 max-w-2xl">
                  <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-bold">
                    {lang === 'en' ? 'NEUPANE COUTURE COLLECTION' : 'न्यौपाने विशेष संकलन'}
                  </span>
                  <h3 className="font-display font-extrabold text-xl sm:text-3xl text-white tracking-tight leading-tight">
                    {lang === 'en' ? cat.nameEn : cat.nameNp}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-250 leading-relaxed font-light">
                    {lang === 'en' ? cat.descriptionEn : cat.descriptionNp}
                  </p>
                </div>
              </div>

              {/* Curtis products grid */}
              {categoryProducts.length === 0 ? (
                <div className="text-center py-10 bg-stone-50 dark:bg-stone-900/30 rounded-2xl border border-stone-150 border-dashed p-6">
                  <p className="text-xs text-stone-400">
                    {lang === 'en' ? 'More products are being added to this category soon.' : 'यस विधामा थप उपहारहरू छिट्टै थपिँदै छन्।'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {categoryProducts.slice(0, 4).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickView={onQuickView}
                    />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

    </div>
  );
}
