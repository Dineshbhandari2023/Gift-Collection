'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { Clock, Tag, Sparkles, AlertCircle, ShoppingBag } from 'lucide-react';
import ProductCard from './ProductCard';

interface OffersViewProps {
  onQuickView: (product: typeof PRODUCTS[0]) => void;
}

export default function OffersView({ onQuickView }: OffersViewProps) {
  const { lang, isMounted } = useApp();

  const t = TRANSLATIONS[lang];

  // Real Countdown Timer State (Target: 14 days from current time)
  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    // Relative countdown from current date (July 11, 2026 to July 25, 2026)
    const targetDate = new Date('2026-07-25T00:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!isMounted) return null;

  // Filter promotional products
  const promoProducts = PRODUCTS.filter(p => p.isSpecialOffer);

  // Filter sub-offers
  const bogoDeals = promoProducts.filter(p => p.offerType === 'bogo');
  const bundleDeals = promoProducts.filter(p => p.offerType === 'bundle');
  const festivalDeals = promoProducts.filter(p => p.offerType === 'festival');
  const seasonalDeals = promoProducts.filter(p => p.offerType === 'seasonal');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16" id="offers-view">
      
      {/* Editorial Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-700 dark:text-amber-400 font-mono text-[10px] uppercase tracking-widest">
          <Tag className="w-3.5 h-3.5 text-amber-500" />
          {lang === 'en' ? 'EXCLUSIVE SAVINGS CLUB' : 'विशेष अफर तथा छुट संकलन'}
        </div>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 dark:text-stone-50 tracking-tight leading-tight">
          {t.specialOffersTitle}
        </h2>
        <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
          {t.specialOffersSubtitle}
        </p>
      </div>

      {/* Hero Offer Banner with ticking Countdown Timer */}
      <div className="relative rounded-[36px] overflow-hidden bg-stone-950 text-white p-8 sm:p-12 border border-amber-500/15 shadow-xl" id="countdown-banner">
        {/* Background glow effects */}
        <div className="absolute top-1/2 -left-36 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -right-36 w-80 h-80 rounded-full bg-rose-500/10 blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          
          {/* Info text */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <span className="text-[10px] font-mono tracking-widest text-amber-400 font-bold uppercase border border-amber-500/20 px-2.5 py-1 rounded-full bg-amber-500/5">
              ⚠️ {t.limitedDeal}
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-4xl leading-tight">
              {lang === 'en' ? 'Teej & Dashain Pre-Booking Bonanza' : 'तीज तथा दसैँ विशेष पूर्व-बुकिङ अफर'}
            </h3>
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed max-w-xl">
              {lang === 'en'
                ? 'Pre-order your customized festival gift hampers, gold-trimmed mugs, or pure silver plated diyas now and secure a flat 25% early-bird discount. Delivery slots are filling up fast!'
                : 'आफ्ना कस्टमाइज्ड चाडपर्व गिफ्ट ह्याम्पर्स, सुनको जलप लगाइएको दियो वा जादुई मगहरू अहिले नै प्रि-अर्डर गर्नुहोस् र २५% सम्मको भारी छुट पाउनुहोस्।'}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <span className="text-stone-400 text-xs font-mono">{t.expiresIn}</span>
              <span className="text-amber-400 font-mono font-bold text-xs flex items-center gap-1">
                <Clock className="w-4 h-4 text-amber-500" /> PROMO_SUMMER_26
              </span>
            </div>
          </div>

          {/* Real Countdown Grid */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="grid grid-cols-4 gap-3 max-w-xs sm:max-w-sm w-full">
              {[
                { label: t.countdownDays, value: timeLeft.days },
                { label: t.countdownHours, value: timeLeft.hours },
                { label: t.countdownMins, value: timeLeft.minutes },
                { label: t.countdownSecs, value: timeLeft.seconds }
              ].map((timeUnit, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center backdrop-blur-sm"
                >
                  <span className="font-mono font-black text-2xl sm:text-3xl text-amber-400 block tracking-tight">
                    {timeUnit.value.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-stone-400 font-medium mt-1 block">
                    {timeUnit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Tabular Rows of Special Offers categories */}

      {/* A. Seasonal Offers */}
      {seasonalDeals.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-stone-200 dark:border-stone-800">
            <Tag className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h4 className="font-display font-extrabold text-lg text-stone-900 dark:text-stone-100">
              {t.seasonalOffer}
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {seasonalDeals.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={onQuickView} />
            ))}
          </div>
        </section>
      )}

      {/* B. Festival Special Discounts */}
      {festivalDeals.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-stone-200 dark:border-stone-800">
            <Tag className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h4 className="font-display font-extrabold text-lg text-stone-900 dark:text-stone-100">
              {t.festivalDiscount}
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {festivalDeals.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={onQuickView} />
            ))}
          </div>
        </section>
      )}

      {/* C. Buy One Get One (BOGO) */}
      {bogoDeals.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-stone-200 dark:border-stone-800">
            <Tag className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h4 className="font-display font-extrabold text-lg text-stone-900 dark:text-stone-100">
              {t.bogoDeal}
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bogoDeals.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={onQuickView} />
            ))}
          </div>
        </section>
      )}

      {/* D. Gift Bundle Deals */}
      {bundleDeals.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-stone-200 dark:border-stone-800">
            <Tag className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h4 className="font-display font-extrabold text-lg text-stone-900 dark:text-stone-100">
              {t.bundleDeal}
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bundleDeals.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={onQuickView} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
