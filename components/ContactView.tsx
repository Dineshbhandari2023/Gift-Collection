'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle2, Globe } from 'lucide-react';

export default function ContactView() {
  const { lang, isMounted } = useApp();

  const t = TRANSLATIONS[lang];

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isMounted) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    // Trigger local submission feedback
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16" id="contact-view">
      
      {/* 1. Page Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="font-mono text-[10px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-400">
          {lang === 'en' ? 'REACH OUT TO OUR TEAM' : 'हामीलाई सम्पर्क गर्नुहोस्'}
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 dark:text-stone-50 tracking-tight leading-tight">
          {t.navContact}
        </h2>
        <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
          {t.getInTouch}
        </p>
      </div>

      {/* 2. Interactive Row: Contact Info card and Inquiry Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Info Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 rounded-[28px] bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-800 shadow-sm space-y-8">
            <h3 className="font-display font-bold text-base text-stone-900 dark:text-stone-50 border-b border-stone-100 dark:border-stone-850 pb-3 uppercase tracking-wide">
              {lang === 'en' ? 'Showroom Headquarters' : 'मुख्य सोरुम ठेगाना'}
            </h3>

            {/* Address */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-stone-900 dark:text-stone-150">
                  {lang === 'en' ? 'Physical Address' : 'लोकेसन'}
                </h4>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  Neupane Mansion, Ward No. 3, Jhamsikhel (Opposite British School), Lalitpur 44700, Nepal.
                </p>
              </div>
            </div>

            {/* Phones */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-stone-900 dark:text-stone-150">
                  {lang === 'en' ? 'Phone Lines (Viber/WhatsApp)' : 'फोन नम्बरहरू'}
                </h4>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  <a href="tel:+97715543210" className="hover:text-amber-600 transition-colors">+977-1-5543210</a>
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400 font-mono">
                  <a href="https://wa.me/9779851123456" target="_blank" rel="noopener noreferrer" className="hover:text-amber-600 transition-colors">+977-9851123456 (VIP Direct Support)</a>
                </p>
              </div>
            </div>

            {/* Emails */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-stone-900 dark:text-stone-150">
                  {lang === 'en' ? 'Electronic Inquiries' : 'इमेल ठेगाना'}
                </h4>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  <a href="mailto:showroom@neupanegifts.com" className="hover:text-amber-600 transition-colors">showroom@neupanegifts.com</a>
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  <a href="mailto:corporate@neupanegifts.com" className="hover:text-amber-600 transition-colors">corporate@neupanegifts.com</a>
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-stone-900 dark:text-stone-150">
                  {lang === 'en' ? 'Showroom Hours' : 'खुल्ने समय'}
                </h4>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-snug">
                  {lang === 'en' ? 'Monday - Sunday: 9:00 AM - 7:00 PM' : 'सोमबार - आइतबार: बिहान ९:०० देखि बेलुका ७:०० सम्म'}
                </p>
                <p className="text-[10px] text-amber-600 dark:text-amber-400 font-mono font-bold uppercase">
                  {lang === 'en' ? 'OPEN ON FESTIVAL HOLIDAYS' : 'चाडपर्व बिदाहरूमा पनि खुला'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-stone-900 border border-stone-200/60 dark:border-stone-800 p-8 rounded-[28px] shadow-sm space-y-6">
          <h3 className="font-display font-bold text-base text-stone-900 dark:text-stone-50 border-b border-stone-100 dark:border-stone-850 pb-3 uppercase tracking-wide flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-amber-500" />
            {lang === 'en' ? 'Drop Us A Message' : 'हामीलाई सन्देश पठाउनुहोस्'}
          </h3>

          {submitted ? (
            <div className="p-8 text-center bg-emerald-500/5 border border-emerald-500/10 rounded-2xl space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                {lang === 'en' ? 'Message Received!' : 'सन्देश प्राप्त भयो!'}
              </h4>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed max-w-sm mx-auto">
                {lang === 'en'
                  ? 'Thank you for reaching out to Neupane Gift Collection! Our Jhamsikhel showroom concierge team will contact you back via phone or email within 2 business hours.'
                  : 'हामीलाई सन्देश पठाउनुभएकोमा धन्यवाद! हाम्रा क्युरेटर प्रतिनिधिले आगामी २ घण्टा भित्र तपाईंलाई फोन वा इमेल मार्फत सम्पर्क गर्नुहुनेछ।'}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2 bg-stone-900 hover:bg-amber-600 text-white hover:text-stone-900 font-bold text-[10px] uppercase tracking-wider rounded-full transition-all"
              >
                {lang === 'en' ? 'Send Another Inquiry' : 'अर्को सन्देश पठाउनुहोस्'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-wider block">
                    {lang === 'en' ? 'Full Name' : 'तपाईंको पूरा नाम'} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Neupane"
                    className="w-full px-4 py-3 text-xs bg-stone-50 dark:bg-stone-850 border border-stone-200 dark:border-stone-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-wider block">
                    {lang === 'en' ? 'Email Address' : 'इमेल ठेगाना'} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full px-4 py-3 text-xs bg-stone-50 dark:bg-stone-850 border border-stone-200 dark:border-stone-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-wider block">
                    {lang === 'en' ? 'Phone Number' : 'फोन नम्बर (ऐच्छिक)'}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9851XXXXXX"
                    className="w-full px-4 py-3 text-xs bg-stone-50 dark:bg-stone-850 border border-stone-200 dark:border-stone-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-wider block">
                    {lang === 'en' ? 'Subject' : 'विषय'}
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Custom Corporate Hampers"
                    className="w-full px-4 py-3 text-xs bg-stone-50 dark:bg-stone-850 border border-stone-200 dark:border-stone-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-wider block">
                  {lang === 'en' ? 'Your Message / Requirement' : 'सन्देश विवरण'} <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your special gifting instructions, occasion, and requested custom engraving names..."
                  className="w-full px-4 py-3 text-xs bg-stone-50 dark:bg-stone-850 border border-stone-200 dark:border-stone-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-rose-400 hover:from-amber-600 hover:to-rose-500 text-stone-900 font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-md flex items-center justify-center gap-2 group"
              >
                <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                {lang === 'en' ? 'Send Secure Message' : 'सन्देश सुरक्षित पठाउनुहोस्'}
              </button>
            </form>
          )}
        </div>

      </div>

      {/* 3. Showroom Map Visual Mockup (Polished Grid Map instead of unconfigured IFrame) */}
      <section className="space-y-4">
        <h3 className="font-display font-bold text-base text-stone-900 dark:text-stone-50 uppercase tracking-wide flex items-center gap-2">
          <Globe className="w-5 h-5 text-amber-500" />
          {lang === 'en' ? 'Showroom Interactive Location' : 'शोरुम अवस्थिति नक्सा'}
        </h3>
        
        {/* Vector Mock Map */}
        <div className="relative h-96 rounded-3xl bg-stone-950 border border-stone-800 shadow-lg overflow-hidden flex items-center justify-center text-center p-8" id="interactive-map-mock">
          {/* Abstract background vector lines */}
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#d97706_1.5px,transparent_1.5px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 max-w-md space-y-4 bg-stone-900/90 backdrop-blur-md p-8 rounded-2xl border border-stone-800">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 mx-auto animate-bounce">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-stone-50">
                Jhamsikhel, Lalitpur, Nepal
              </h4>
              <p className="text-[10.5px] text-stone-400 mt-1.5 leading-relaxed">
                {lang === 'en' 
                  ? 'Our boutique store is located directly opposite to The British School entrance on the main Jhamsikhel Road. Free private parking for showroom guests is available.'
                  : 'हाम्रो सोरुम झम्सिखेल मुख्य सडकमा ब्रिटिस स्कुलको ठीक विपरित दिशामा रहेको छ। पाहुनाहरूका लागि नि:शुल्क पार्किङ सुविधा उपलब्ध छ।'}
              </p>
            </div>
            <div className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-wider">
              GPS: 27.6789° N, 85.3123° E
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
