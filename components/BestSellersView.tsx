'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { Sparkles, Trophy, ShieldCheck, Heart } from 'lucide-react';
import ProductCard from './ProductCard';

interface BestSellersViewProps {
  onQuickView: (product: typeof PRODUCTS[0]) => void;
}

export default function BestSellersView({ onQuickView }: BestSellersViewProps) {
  const { lang, isMounted } = useApp();

  const t = TRANSLATIONS[lang];

  if (!isMounted) return null;

  // Filter bestseller items
  const bestSellers = PRODUCTS.filter(p => p.isBestSeller);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12" id="best-sellers-view">
      
      {/* Editorial Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-700 dark:text-amber-400 font-mono text-[10px] uppercase tracking-widest">
          <Trophy className="w-3.5 h-3.5 text-amber-500" />
          {lang === 'en' ? 'GOLD MEDAL FAVORITES' : 'अत्यधिक रुचाइएका सर्वोत्कृष्ट सामानहरू'}
        </div>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 dark:text-stone-50 tracking-tight leading-tight">
          {t.bestSellersTitle}
        </h2>
        <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
          {t.bestSellersSubtitle}
        </p>
      </div>

      {/* Feature stats for bestsellers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-amber-500/5 border border-amber-500/10 p-6 sm:p-8 rounded-3xl" id="bestseller-perks">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600 shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">
              {lang === 'en' ? 'Top Rated Gems' : 'उत्कृष्ट रेटिङ पाएका'}
            </h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 leading-relaxed">
              {lang === 'en' ? 'Voted 4.8+ Stars consistently by our high-end luxury customers.' : 'हाम्रा भीआईपी ग्राहकहरूद्वारा ४.८ भन्दा बढी रेटिङ प्रदान गरिएको।'}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">
              {lang === 'en' ? 'VIP Luxury Packaging' : 'भीआईपी विशेष प्याकिङ'}
            </h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 leading-relaxed">
              {lang === 'en' ? 'Includes velvet boxes, gold-leaf ribbons, and customized greeting cards.' : 'हरेक अर्डरमा मखमली बाकस, सुनौलो रिबन र ग्रीटिंग कार्डहरू नि:शुल्क समावेश।'}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">
              {lang === 'en' ? '100% Satisfaction' : 'शतप्रतिशत सन्तुष्टि ग्यारेन्टी'}
            </h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 leading-relaxed">
              {lang === 'en' ? 'Meticulously inspected for scratches, freshness, or printing errors.' : 'सामान पठाउनु अघि स्क्र्याच वा कुनै गल्ती नभएको विस्तृत जाँच गरिने।'}
            </p>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {bestSellers.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={onQuickView}
          />
        ))}
      </div>

    </div>
  );
}
