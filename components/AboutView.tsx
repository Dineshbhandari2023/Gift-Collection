'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { Award, Compass, Heart, ShieldAlert, Sparkles, Users, Landmark, Clock } from 'lucide-react';
import Image from 'next/image';

export default function AboutView() {
  const { lang, isMounted } = useApp();

  const t = TRANSLATIONS[lang];

  if (!isMounted) return null;

  // Static corporate stats
  const stats = [
    { value: '15,000+', label: lang === 'en' ? 'Gifts Delivered' : 'वितरित उपहारहरू' },
    { value: '4.9/5', label: lang === 'en' ? 'Average Rating' : 'औसत ग्राहक रेटिङ' },
    { value: '12+', label: lang === 'en' ? 'Occasions Guides' : 'चाडपर्व र विधा गाइडहरू' },
    { value: '25+', label: lang === 'en' ? 'Local Artisans' : 'नेपाली कलाकार टोली' }
  ];

  // Team list
  const team = [
    {
      name: 'Ramesh Neupane',
      role: lang === 'en' ? 'Founder & Creative Director' : 'संस्थापक तथा सिर्जनात्मक निर्देशक',
      desc: lang === 'en' ? 'Artisanal gift visionary with 15+ years curating corporate events.' : '१५ वर्ष भन्दा बढी क्युरेसन अनुभव भएका ब्रान्ड भिजनरी।',
      image: 'https://picsum.photos/seed/ramesh/300/400'
    },
    {
      name: 'Sushila Neupane',
      role: lang === 'en' ? 'Chief Floral Designer' : 'प्रमुख पुष्प तथा ह्याम्पर डिजाइनर',
      desc: lang === 'en' ? 'Trained in premium Dutch flower arrangement and bespoke hamper curation.' : 'नेपालकै प्रसिद्ध पुष्प तथा प्रिमियम ह्याम्पर डिजाइनर।',
      image: 'https://picsum.photos/seed/sushila/300/400'
    },
    {
      name: 'Binod Shrestha',
      role: lang === 'en' ? 'Master Laser Engraving Artist' : 'प्रमुख लेजर कुँद्ने कलाकार',
      desc: lang === 'en' ? 'Bespoke walnut wood and metal calligraphy designer.' : 'काठ तथा तामा धातुमा कस्टमाइज्ड आर्ट कुँद्ने प्रमुख प्राविधिक।',
      image: 'https://picsum.photos/seed/binod/300/400'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16" id="about-view">
      
      {/* 1. Page Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="font-mono text-[10px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-400">
          {lang === 'en' ? 'OUR COUTURE SPIRIT' : 'हाम्रो उद्देश्य र इतिहास'}
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 dark:text-stone-50 tracking-tight leading-tight">
          {t.navAbout}
        </h2>
        <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
          {t.ourStory}
        </p>
      </div>

      {/* 2. Story Section with luxury imagery */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column content */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-700 dark:text-amber-400 font-mono text-[9px] uppercase tracking-widest">
            <Landmark className="w-3.5 h-3.5 text-amber-500" />
            {lang === 'en' ? 'ESTABLISHED 2018' : 'स्थापना २०१८'}
          </span>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-stone-900 dark:text-stone-50 leading-tight">
            {lang === 'en' ? 'Crafting Luxurious Legacies, One Crate At A Time' : 'प्रत्येक बक्समा शुद्ध र उत्कृष्ट कलाको सम्झना'}
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
            {lang === 'en'
              ? 'At Neupane Gift Collection, we believe that gifts are more than just physical items; they are tangible translations of your deepest gratitude, love, and respect. Founded in 2018 as a humble design studio, we set out to redefine the standard of luxury corporate gifting and personal hampers in Kathmandu.'
              : 'हामी विश्वास गर्छौं कि उपहारहरू केवल सामान मात्र होइनन्; यो तपाईको कृतज्ञता, आदर र मायाको वास्तविक अभिव्यक्ति हो। सन् २०१८ मा स्थापना भएको न्यौपाने गिफ्ट कलेक्सनले काठमाडौंमा प्रिमियम उपहार तथा कर्पोरेट ह्याम्पर्सको परिभाषालाई नयाँ आयाम दिएको छ।'}
          </p>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
            {lang === 'en'
              ? 'Every single collection box in our showroom is handmade using local Nepali walnut wood, natural canvas fabrics, and fine imported chocolates. Our master artists work around the clock to hand-engrave custom initials, logos, and messages with precision.'
              : 'हाम्रो सोरुममा उपलब्ध हरेक दियो, घडी, मग र मेटल नेमप्लेटहरू नेपाली मौलिक काठ, कस्टमाइज्ड ढाका र प्रिमियम धातुहरू मिसाएर तयार पारिन्छन्। हाम्रा वरिष्ठ कुँद्ने कलाकारहरू हरेक बुट्टा र नामलाई पूर्ण परिशुद्धताका साथ कुँद्छन्।'}
          </p>
        </div>

        {/* Right column wide mockup with floating items */}
        <div className="lg:col-span-6 relative flex justify-center">
          <div className="relative aspect-[4/3] w-full max-w-[500px] rounded-3xl overflow-hidden shadow-xl border-4 border-white dark:border-stone-850">
            <Image
              src="https://picsum.photos/seed/about-crafting/800/600"
              alt="Artisanal Hand Engraving"
              fill
              className="object-cover"
              sizes="(max-w-768px) 100vw, 500px"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* 3. Stats Block */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-stone-100/50 dark:bg-stone-900/40 border border-stone-200/40 dark:border-stone-800 p-8 rounded-3xl" id="about-stats-bar">
        {stats.map((st, idx) => (
          <div key={idx} className="text-center space-y-1.5">
            <span className="font-display font-black text-2xl sm:text-4xl text-amber-600 dark:text-amber-400 block tracking-tight">
              {st.value}
            </span>
            <span className="text-[10px] font-mono tracking-widest uppercase text-stone-400 dark:text-stone-500 font-semibold block">
              {st.label}
            </span>
          </div>
        ))}
      </section>

      {/* 4. Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8" id="mission-vision-grid">
        {/* Mission */}
        <div className="bg-white dark:bg-stone-900 p-8 rounded-3xl border border-stone-150 dark:border-stone-800 shadow-sm space-y-4">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600">
            <Compass className="w-5.5 h-5.5" />
          </div>
          <h4 className="font-display font-bold text-base text-stone-900 dark:text-stone-50">
            {lang === 'en' ? 'Our Mission' : 'हाम्रो लक्ष्य'}
          </h4>
          <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
            {lang === 'en'
              ? 'To foster deep personal and corporate relationships by curating hand-finished, sustainable, and luxurious gifting configurations that represent the highest standard of Nepalese craftsmanship.'
              : 'नेपाली कला र हस्तकलालाई प्रवर्धन गर्दै प्रिमियम र दिगो प्याकेजिङका साथ उत्कृष्ट कर्पोरेट र व्यक्तिगत सम्बन्धहरू सुमधुर बनाउन मद्दत गर्नु नै हाम्रो प्रमुख लक्ष्य हो।'}
          </p>
        </div>

        {/* Vision */}
        <div className="bg-white dark:bg-stone-900 p-8 rounded-3xl border border-stone-150 dark:border-stone-800 shadow-sm space-y-4">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600">
            <Sparkles className="w-5.5 h-5.5" />
          </div>
          <h4 className="font-display font-bold text-base text-stone-900 dark:text-stone-50">
            {lang === 'en' ? 'Our Vision' : 'हाम्रो दूरदृष्टि'}
          </h4>
          <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
            {lang === 'en'
              ? 'To be recognized globally as Nepal\'s most innovative house of design and gifting luxury, bridging traditional handcrafting with smart customization for a seamless global diaspora.'
              : 'नेपालकै प्रिमियम गिफ्ट ब्रान्डका रूपमा स्थापित भई विश्वभर छरिएका नेपालीहरूलाई आफ्ना आफन्तजनसम्म मौलिक नेपाली माया पुर्‍याउने अत्याधुनिक माध्यम बन्नु हाम्रो दूरदृष्टि हो।'}
          </p>
        </div>
      </section>

      {/* 5. Core Values */}
      <section className="space-y-8">
        <h4 className="font-display font-bold text-base text-center text-stone-900 dark:text-stone-50 uppercase tracking-wide">
          {lang === 'en' ? 'Our Core Values' : 'हाम्रा मुख्य मान्यताहरू'}
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex gap-4 p-5 rounded-2xl border border-stone-100 dark:border-stone-850">
            <Award className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-stone-950 dark:text-stone-100">
                {lang === 'en' ? 'Uncompromising Quality' : 'अतुलनीय गुणस्तर'}
              </h5>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 leading-relaxed">
                {lang === 'en' ? 'We source only fine lead-free metals, pure rose petals, and grade-A certified materials.' : 'हामी केवल उत्कृष्ट धातु, ताजा फूल र प्रमाणित उच्च-स्तरीय सामानहरू मात्र प्रयोग गर्छौं।'}
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-5 rounded-2xl border border-stone-100 dark:border-stone-850">
            <Users className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-stone-950 dark:text-stone-100">
                {lang === 'en' ? 'Artisans Support' : 'कलाकार सशक्तिकरण'}
              </h5>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 leading-relaxed">
                {lang === 'en' ? 'Over 40% of our revenues go directly back to rural master carvers and packaging creators.' : 'हाम्रो कुल आम्दानीको ४०% भन्दा बढी ग्रामीण र स्थानीय कलाकारहरूलाई प्रत्यक्ष सहयोग पुग्दछ।'}
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-5 rounded-2xl border border-stone-100 dark:border-stone-850">
            <Heart className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-stone-950 dark:text-stone-100">
                {lang === 'en' ? 'Eco-Conscious Packaging' : 'पर्यावरण-मैत्री प्याकेजिङ'}
              </h5>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 leading-relaxed">
                {lang === 'en' ? 'Zero single-use plastics. We use premium hand-woven Lokta sleeves and biodegradable straw padding.' : 'प्लाष्टिक रहित प्याकेजिङ। हामी मौलिक नेपाली हाते हाते कागज (लोक्ता) र जुटको डोरी प्रयोग गर्छौं।'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Team Section */}
      <section className="space-y-8" id="about-team-grid">
        <h4 className="font-display font-bold text-base text-center text-stone-900 dark:text-stone-50 uppercase tracking-wide">
          {lang === 'en' ? 'The Minds Behind Neupane' : 'हाम्रो दक्ष क्युरेटर टोली'}
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-stone-900 rounded-3xl overflow-hidden border border-stone-150 dark:border-stone-800 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="relative aspect-[3/4] bg-stone-100 dark:bg-stone-950">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-102 transition-transform duration-500"
                  sizes="300px"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-5 text-center space-y-1.5">
                <h5 className="font-display font-bold text-sm text-stone-900 dark:text-stone-50">
                  {member.name}
                </h5>
                <p className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold uppercase">
                  {member.role}
                </p>
                <p className="text-[11px] text-stone-500 dark:text-stone-400 leading-relaxed pt-1.5 border-t border-stone-100 dark:border-stone-850">
                  {member.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
