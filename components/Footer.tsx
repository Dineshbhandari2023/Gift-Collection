'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { Sparkles, MapPin, Phone, Mail, Instagram, Facebook, Send, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const { lang, setView, isMounted } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const t = TRANSLATIONS[lang];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  if (!isMounted) return null;

  return (
    <footer className="bg-[#4A433E] text-[#FAF8F5]/90 border-t border-[#E8DFD8] dark:bg-stone-950 dark:text-stone-300 dark:border-stone-850 transition-colors" id="app-footer">
      {/* Top Newsletter & Promo Banner */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-md text-center lg:text-left">
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[#E2C792] flex items-center justify-center lg:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
              {t.newsletterTitle}
            </h3>
            <p className="text-stone-300 text-xs mt-1.5 leading-relaxed">
              {t.newsletterSubtitle}
            </p>
          </div>
          <div className="w-full max-w-md">
            <form onSubmit={handleSubscribe} className="flex relative items-center">
              <input
                type="email"
                required
                placeholder={t.newsletterPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#FAF8F5]/10 border border-white/20 text-[#FAF8F5] text-xs px-4 py-3 rounded-full focus:outline-none focus:ring-1 focus:ring-[#D4AF37] pr-24"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bg-[#D4AF37] hover:bg-[#FAF8F5] text-stone-950 hover:text-[#8B5E3C] font-bold text-[11px] uppercase tracking-wider px-4 py-2 rounded-full transition-all flex items-center gap-1.5"
              >
                <Send className="w-3 h-3" />
                {t.subscribeBtn.split(' ')[0]}
              </button>
            </form>
            {subscribed && (
              <p className="text-emerald-400 text-xs mt-2 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {t.newsletterSubSuccess}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand Col */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <span className="font-serif font-bold text-lg text-[#E2C792] tracking-tight leading-none uppercase">
              NEUPANE COLLECTION
            </span>
          </div>
          <p className="text-stone-300 text-xs leading-relaxed font-sans">
            {lang === 'en' 
              ? 'Our collection is founded on the timeless philosophy of gifting as an art. We craft bespoke gift hampers, personalized keepsakes, and breathtaking designs that become treasured stories.'
              : 'उपहार प्रदान गर्नु एक अनुपम कला हो। हामी कलात्मक गिफ्ट ह्याम्पर्स र कस्टमाइज्ड सामानहरू तयार गर्छौं जसले सम्झनाहरूलाई सदावहार बनाउँदछ।'}
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:bg-[#D4AF37] hover:text-stone-950 flex items-center justify-center text-stone-300 transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:bg-[#D4AF37] hover:text-stone-950 flex items-center justify-center text-stone-300 transition-all">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif font-bold text-white text-sm tracking-wider uppercase mb-5">
            {t.quickLinks}
          </h4>
          <ul className="space-y-3 text-xs text-stone-300">
            <li>
              <button onClick={() => setView('home')} className="hover:text-[#E2C792] transition-colors cursor-pointer">
                {t.navHome}
              </button>
            </li>
            <li>
              <button onClick={() => setView('shop')} className="hover:text-[#E2C792] transition-colors cursor-pointer">
                {t.navShop}
              </button>
            </li>
            <li>
              <button onClick={() => setView('categories')} className="hover:text-[#E2C792] transition-colors cursor-pointer">
                {t.navCategories}
              </button>
            </li>
            <li>
              <button onClick={() => setView('bestsellers')} className="hover:text-[#E2C792] transition-colors cursor-pointer">
                {t.navBestSellers}
              </button>
            </li>
            <li>
              <button onClick={() => setView('offers')} className="hover:text-[#E2C792] transition-colors cursor-pointer">
                {t.navOffers}
              </button>
            </li>
            <li>
              <button onClick={() => setView('about')} className="hover:text-[#E2C792] transition-colors cursor-pointer">
                {t.navAbout}
              </button>
            </li>
          </ul>
        </div>

        {/* Occasion Categories */}
        <div>
          <h4 className="font-serif font-bold text-white text-sm tracking-wider uppercase mb-5">
            {t.categoriesList}
          </h4>
          <ul className="space-y-3 text-xs text-stone-300">
            <li>
              <button onClick={() => setView('categories')} className="hover:text-[#E2C792] transition-colors cursor-pointer">
                {lang === 'en' ? 'Anniversary Hampers' : 'वार्षिकोत्सव ह्याम्पर्स'}
              </button>
            </li>
            <li>
              <button onClick={() => setView('categories')} className="hover:text-[#E2C792] transition-colors cursor-pointer">
                {lang === 'en' ? 'Personalized Treasures' : 'व्यक्तिगत उपहारहरू'}
              </button>
            </li>
            <li>
              <button onClick={() => setView('categories')} className="hover:text-[#E2C792] transition-colors cursor-pointer">
                {lang === 'en' ? 'Birthday Surprise Baskets' : 'जन्मदिन विशेष टोकरी'}
              </button>
            </li>
            <li>
              <button onClick={() => setView('categories')} className="hover:text-[#E2C792] transition-colors cursor-pointer">
                {lang === 'en' ? 'Festival Celebration Sets' : 'चाडपर्व बक्सहरू'}
              </button>
            </li>
            <li>
              <button onClick={() => setView('categories')} className="hover:text-[#E2C792] transition-colors cursor-pointer">
                {lang === 'en' ? 'Executive Corporate Tokens' : 'कर्पोरेट उपहारहरू'}
              </button>
            </li>
          </ul>
        </div>

        {/* Showroom Contact details */}
        <div>
          <h4 className="font-serif font-bold text-white text-sm tracking-wider uppercase mb-5">
            {t.getInTouch}
          </h4>
          <ul className="space-y-3.5 text-xs text-stone-300">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#E2C792] shrink-0 mt-0.5" />
              <span>{t.storeAddressVal}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#E2C792] shrink-0" />
              <span>+977-1-5544332, +977-9851122334</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#E2C792] shrink-0" />
              <span>info@neupanegifts.com</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Legal Copyright */}
      <div className="bg-stone-950/40 text-stone-400 text-[10px] font-mono py-6 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © 2026 Neupane Gift Collection Pvt. Ltd. All rights reserved. Lalitpur, Nepal.
          </p>
          <div className="flex gap-4">
            <span className="hover:text-stone-200 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-stone-200 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-stone-200 cursor-pointer">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
