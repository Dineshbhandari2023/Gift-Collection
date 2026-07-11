"use client";

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { PRODUCTS, CATEGORIES, TESTIMONIALS, FAQS } from "../data/products";
import { TRANSLATIONS } from "../data/translations";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Heart,
  Truck,
  Gift,
  Star,
  ChevronDown,
  Check,
  Award,
  Eye,
  Mail,
  ShoppingBag,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import ProductCard from "./ProductCard";

interface HomeViewProps {
  onQuickView: (product: (typeof PRODUCTS)[0]) => void;
}

export default function HomeView({ onQuickView }: HomeViewProps) {
  const {
    lang,
    setView,
    isMounted,
    setSelectedProductId,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useApp();
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  if (!isMounted) return null;

  // Grab a subset for preview
  const featuredCategories = CATEGORIES.slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
  const promoProduct = PRODUCTS.find((p) => p.id === 3) || PRODUCTS[0];

  const handleCategoryClick = (catId: string) => {
    setView("categories");
    // Scroll to section can be handled on categories page, or we can save an active category filter
  };

  const handleProductClick = (id: number) => {
    setSelectedProductId(id);
    setView("product-details");
  };

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  const handleAddToCart = (
    e: React.MouseEvent,
    product: (typeof PRODUCTS)[0],
  ) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlistClick = (
    e: React.MouseEvent,
    product: (typeof PRODUCTS)[0],
  ) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div className="space-y-20 pb-16" id="home-view">
      {/* 1. Hero Section */}
      <section className="relative min-h-[75vh] flex items-center bg-[#FAF8F5]/85 dark:bg-stone-900/75 overflow-hidden px-6 py-16 rounded-[40px] border border-[#E8DFD8] dark:border-stone-800 shadow-sm mx-4 sm:mx-6 lg:mx-8">
        {/* Abstract background circles */}
        <div className="absolute top-1/4 -left-36 w-96 h-96 rounded-full bg-[#D4AF37]/10 dark:bg-stone-800/20 blur-3xl" />
        <div className="absolute bottom-1/4 -right-36 w-96 h-96 rounded-full bg-[#FAF8F5] dark:bg-stone-950 blur-3xl opacity-65" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#8B5E3C] dark:text-[#E2C792] font-mono text-[10px] uppercase tracking-widest font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              {lang === "en"
                ? "Nepalese Royal Gifting Experience"
                : "नेपाली शाही उपहार अनुभव"}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-[#4A433E] dark:text-stone-50 leading-tight tracking-tighter italic"
            >
              {t.heroTitle}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-stone-600 dark:text-stone-300 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans"
            >
              {t.heroSubtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <button
                onClick={() => setView("shop")}
                className="px-8 py-3.5 bg-[#8B5E3C] hover:bg-[#5A3E28] dark:bg-[#D4AF37] dark:hover:bg-[#E2C792] text-white dark:text-stone-950 rounded-full font-medium tracking-wide shadow-xl shadow-[#8B5E3C]/20 hover:scale-103 transform transition-all flex items-center gap-2 group w-full sm:w-auto justify-center"
              >
                {t.heroCta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => setView("about")}
                className="px-8 py-3.5 border border-[#E8DFD8] dark:border-stone-700 hover:bg-[#FAF8F5]/60 dark:hover:bg-stone-800 text-[#8B5E3C] dark:text-stone-200 font-medium text-sm rounded-full transition-all w-full sm:w-auto text-center"
              >
                {lang === "en" ? "Our Heritage" : "हाम्रो कथा"}
              </button>
            </motion.div>
          </div>

          {/* Right Image/Mockup Grid */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-[380px] aspect-[4/5] bg-white/40 dark:bg-stone-900/40 backdrop-blur-md rounded-[40px] p-4 shadow-2xl border border-white/60 dark:border-stone-800/60"
            >
              <div className="relative w-full h-full rounded-[32px] overflow-hidden border border-white/40 dark:border-white/5 shadow-md">
                <Image
                  src="https://picsum.photos/seed/neupane-hero/800/1000"
                  alt="Neupane Gift Showroom"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-w-768px) 100vw, 400px"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating review card overlay */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/80 dark:bg-stone-900/80 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/60 dark:border-stone-800 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-stone-500 uppercase tracking-widest leading-none">
                    VIP FAVORITE
                  </p>
                  <p className="text-xs font-semibold text-stone-900 dark:text-stone-100 truncate mt-1">
                    Royal Crimson Rose Bouquet
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Featured Categories Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-stone-900 dark:text-stone-100 tracking-tight">
            {t.categoriesTitle}
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl mx-auto">
            {t.categoriesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCategories.map((cat, idx) => (
            <div
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="group cursor-pointer relative h-80 rounded-[32px] overflow-hidden shadow-sm border border-white/60 dark:border-stone-800/80 p-2 bg-white/40 dark:bg-stone-900/40 backdrop-blur-md transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="relative w-full h-full rounded-[24px] overflow-hidden">
                <Image
                  src={cat.bannerImage}
                  alt={lang === "en" ? cat.nameEn : cat.nameNp}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-w-768px) 100vw, 280px"
                  referrerPolicy="no-referrer"
                />
                {/* Gradient tint */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/35 to-transparent" />

                {/* Info Overlay */}
                <div className="absolute bottom-6 left-6 right-6 space-y-1.5">
                  <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase font-bold">
                    {lang === "en" ? "PREMIUM COLLECTION" : "प्रिमियम संकलन"}
                  </span>
                  <h4 className="font-serif font-bold text-base sm:text-lg text-white">
                    {lang === "en" ? cat.nameEn : cat.nameNp}
                  </h4>
                  <p className="text-[10.5px] text-stone-200 leading-snug line-clamp-2">
                    {lang === "en" ? cat.descriptionEn : cat.descriptionNp}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-8">
          <button
            onClick={() => setView("categories")}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#8B5E3C] dark:text-[#E2C792] hover:underline"
          >
            {lang === "en"
              ? "Explore All 12 Categories"
              : "सबै १२ विधाहरू हेर्नुहोस्"}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 3. Best-Selling Products Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h3 className="font-serif font-bold text-3xl sm:text-4xl text-[#4A433E] dark:text-stone-100 tracking-tight italic">
            {t.bestSellersTitle}
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl mx-auto">
            {t.bestSellersSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>

        <div className="text-center pt-10">
          <button
            onClick={() => setView("bestsellers")}
            className="px-8 py-3.5 border border-[#E8DFD8] dark:border-stone-700 hover:bg-[#FAF8F5]/80 dark:hover:bg-stone-800 text-[#8B5E3C] dark:text-stone-200 font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-sm bg-white/40 backdrop-blur-md"
          >
            {t.viewAll}
          </button>
        </div>
      </section>

      {/* 4. Special Offers promo banner section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          onClick={() => setView("offers")}
          className="cursor-pointer group relative rounded-[40px] overflow-hidden bg-gradient-to-r from-[#8B5E3C] via-[#5A3E28] to-[#8B5E3C] text-white p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 shadow-xl border border-[#D4AF37]/30"
        >
          {/* Decorative pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.05),transparent)] pointer-events-none" />

          {/* Left info column */}
          <div className="space-y-6 text-center lg:text-left relative z-10 max-w-xl">
            <span className="inline-block px-3.5 py-1.5 bg-[#FAF8F5]/25 border border-white/20 text-[#FAF8F5] font-mono font-bold text-[9px] uppercase tracking-widest rounded-full">
              {lang === "en" ? "FESTIVAL SPECIAL DISCOUNTS" : "चाडपर्व अफर"}
            </span>
            <h3 className="font-serif font-bold text-2xl sm:text-4xl text-white tracking-tight leading-tight italic">
              {lang === "en"
                ? "Neupane Royal Anniversary Celebration Box"
                : "न्यौपाने रोयल वार्षिकोत्सव बाकस"}
            </h3>
            <p className="text-stone-200 text-xs sm:text-sm leading-relaxed">
              {lang === "en"
                ? "Get custom hand-engraved Couple Mug sets inside our flagship leather anniversary hampers at an exclusive 12% anniversary discount. Pure luxury, affordable memories."
                : "हाम्रो प्रिमियम एनिभर्सरी बक्समा १२% को विशेष छुट! यस अवसरलाई सुनौलो सम्झनाका साथ मनाउनुहोस्।"}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <span className="text-2xl font-bold text-[#E2C792] font-mono">
                Rs. 8,500{" "}
                <span className="text-xs font-normal text-stone-400 line-through">
                  Rs. 9,650
                </span>
              </span>
              <span className="text-[10px] font-mono text-[#FAF8F5] border border-white/25 bg-white/5 px-2.5 py-0.5 rounded-full">
                SAVE Rs. 1,150
              </span>
            </div>
            <button
              onClick={() => setView("offers")}
              className="px-6 py-3.5 bg-[#FAF8F5] text-[#8B5E3C] font-bold text-xs uppercase tracking-wider rounded-full hover:bg-[#D4AF37] hover:text-stone-950 transition-all flex items-center gap-1.5 mx-auto lg:mx-0 shadow-lg"
            >
              {lang === "en" ? "Claim Promo Deal" : "अफर दावी गर्नुहोस्"}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right image column */}
          <div className="relative w-full max-w-[280px] aspect-square rounded-[32px] overflow-hidden shrink-0 shadow-lg border border-white/20 p-2 bg-white/10 backdrop-blur-sm group-hover:scale-102 transition-transform duration-500">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden">
              <Image
                src="https://picsum.photos/seed/royalbox-promo/600/600"
                alt="Promo Box"
                fill
                className="object-cover"
                sizes="280px"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us (Bento Features) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h3 className="font-serif font-bold text-3xl sm:text-4xl text-[#4A433E] dark:text-stone-100 tracking-tight italic">
            {t.whyChooseUsTitle}
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl mx-auto">
            {t.whyChooseUsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-8 rounded-[32px] bg-white/40 dark:bg-stone-900/40 backdrop-blur-md border border-white/60 dark:border-stone-850 text-center space-y-4 hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#8B5E3C] dark:text-[#E2C792] mx-auto">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-serif font-bold text-base text-[#4A433E] dark:text-stone-100">
              {lang === "en"
                ? "Artisanal Craftsmanship"
                : "उत्कृष्ट हस्तकला फिनिसिङ"}
            </h4>
            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              {lang === "en"
                ? "Every walnut box, leather wallet, and acrylic light plate is laser-engraved with absolute precision by master local artists."
                : "हाम्रा हरेक काठका बाकस, छालाका वालेट र एक्रिलिक लाइट प्लेटहरू दक्ष कलाकारहरूद्वारा लेजर प्रविधि मार्फत कुँदिन्छन्।"}
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-[32px] bg-white/40 dark:bg-stone-900/40 backdrop-blur-md border border-white/60 dark:border-stone-850 text-center space-y-4 hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#8B5E3C] dark:text-[#E2C792] mx-auto">
              <Truck className="w-5 h-5" />
            </div>
            <h4 className="font-serif font-bold text-base text-[#4A433E] dark:text-stone-100">
              {lang === "en"
                ? "Express Safe Shipping"
                : "सुरक्षित र छिटो डेलिभरी"}
            </h4>
            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              {lang === "en"
                ? "Doorstep delivery inside Kathmandu valley within 24 hours. Express secured courier to major cities of Nepal within 48-72 hours."
                : "काठमाडौं उपत्यकाभित्र २४ घण्टा भित्र होम डेलिभरी सेवा, र नेपालका मुख्य सहरहरूमा ४८-७२ घण्टा भित्र एक्सप्रेस डेलिभरी।"}
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-[32px] bg-white/40 dark:bg-stone-900/40 backdrop-blur-md border border-white/60 dark:border-stone-850 text-center space-y-4 hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#8B5E3C] dark:text-[#E2C792] mx-auto">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-serif font-bold text-base text-[#4A433E] dark:text-stone-100">
              {lang === "en"
                ? "Timeless Premium Quality"
                : "दीर्घकालीन र विश्वसनीय गुणस्तर"}
            </h4>
            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              {lang === "en"
                ? "Only pure brass, 925 sterling silver, Dutch red roses, and gourmet Belgian dark chocolates enter our curated gift hampers."
                : "हामी केवल शुद्ध पित्तल, ९२५ स्टर्लिंग चाँदी, ताजा गुलाब र बेल्जियन डार्क चकलेटहरू मात्र हाम्रो उपहार बास्केटमा सजाउँछौं।"}
            </p>
          </div>
        </div>
      </section>

      {/* 6. About Preview */}
      <section className="bg-[#FAF8F5]/85 dark:bg-stone-900/40 border-y border-[#E8DFD8] dark:border-stone-800/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column Image */}
          <div className="relative aspect-[16/10] w-full bg-white/40 dark:bg-stone-900/40 backdrop-blur-md p-2 rounded-[32px] border border-white/60 dark:border-stone-800 shadow-md">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden">
              <Image
                src="https://picsum.photos/seed/showroom-about/900/600"
                alt="Neupane Showroom"
                fill
                className="object-cover"
                sizes="(max-w-768px) 100vw, 500px"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column Text */}
          <div className="space-y-6">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8B5E3C] dark:text-[#E2C792]">
              {lang === "en" ? "OUR HERITAGE" : "हाम्रो विरासत"}
            </span>
            <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#4A433E] dark:text-stone-100 tracking-tight leading-tight italic">
              {lang === "en"
                ? "Curating Golden Memories Since 2018"
                : "सन् २०१८ देखि सुनौलो सम्झना क्युरेट गर्दै"}
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              {lang === "en"
                ? "Neupane Gift Collection started as a boutique design studio in Lalitpur, with a simple dream: to turn gifting from a checklist item into a luxurious heartfelt memory. Today, we stand as Nepal's premier showroom for executive hampers, fine floral concepts, and custom metal engravings, partnering with leading corporate entities and helping families bridge distances."
                : "न्यौपाने गिफ्ट कलेक्सन ललितपुरमा एउटा सानो बुटिक डिजाइन स्टुडियोको रूपमा सुरु भएको थियो। आज, हामी नेपालकै उत्कृष्ट गिफ्ट शोरुमका रूपमा स्थापित भएका छौं जहाँ हामी कर्पोरेट ह्याम्पर्स, विवाहका टोकरी र कस्टमाइज्ड मेटल क्राफ्टहरू क्युरेट गर्छौं।"}
            </p>
            <button
              onClick={() => setView("about")}
              className="px-6 py-3 bg-[#8B5E3C] hover:bg-[#5A3E28] dark:bg-[#D4AF37] dark:hover:bg-[#E2C792] text-white dark:text-stone-950 text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-md"
            >
              {lang === "en"
                ? "Read Our Complete Story"
                : "हाम्रो विस्तृत कथा पढ्नुहोस्"}
            </button>
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h3 className="font-serif font-bold text-3xl sm:text-4xl text-[#4A433E] dark:text-stone-100 tracking-tight italic">
            {t.testimonialsTitle}
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl mx-auto">
            {t.testimonialsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-white/40 dark:bg-stone-900/40 backdrop-blur-md p-8 rounded-[32px] border border-white/60 dark:border-stone-850 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center text-[#D4AF37] gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-stone-600 dark:text-stone-300 text-xs italic leading-relaxed">
                  &ldquo;{lang === "en" ? test.commentEn : test.commentNp}
                  &rdquo;
                </p>
              </div>

              {/* Author profile */}
              <div className="flex items-center gap-3.5 pt-6 mt-6 border-t border-[#E8DFD8] dark:border-stone-800">
                <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 bg-stone-100 border border-[#E8DFD8]">
                  <Image
                    src={test.avatar}
                    alt={test.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0">
                  <h5 className="text-xs font-bold text-[#4A433E] dark:text-stone-100">
                    {test.name}
                  </h5>
                  <p className="text-[10px] font-mono text-stone-400 mt-0.5">
                    {lang === "en" ? test.roleEn : test.roleNp}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Gallery Showcase (Aesthetic visual grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h3 className="font-serif font-bold text-3xl sm:text-4xl text-[#4A433E] dark:text-stone-100 tracking-tight italic">
            {t.galleryTitle}
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-xl mx-auto">
            {t.gallerySubtitle}
          </p>
        </div>

        {/* Bento grid layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[450px]">
          {/* Big item */}
          <div className="relative col-span-2 row-span-2 rounded-[32px] overflow-hidden bg-white/40 dark:bg-stone-900/40 p-2 border border-white/60 dark:border-stone-850 group cursor-pointer">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden">
              <Image
                src="https://picsum.photos/seed/gallery-large/1000/1000"
                alt="Pre-curated premium set"
                fill
                className="object-cover group-hover:scale-104 transition-transform duration-500"
                sizes="(max-w-768px) 100vw, 500px"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/50 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-[11px] font-mono font-bold tracking-widest text-white uppercase">
                  Premium Packaging
                </span>
              </div>
            </div>
          </div>

          <div className="relative rounded-[32px] overflow-hidden bg-white/40 dark:bg-stone-900/40 p-2 border border-white/60 dark:border-stone-850 group cursor-pointer">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden">
              <Image
                src="https://picsum.photos/seed/gallery-2/600/600"
                alt="Bespoke hampers detail"
                fill
                className="object-cover group-hover:scale-104 transition-transform duration-500"
                sizes="250px"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="relative rounded-[32px] overflow-hidden bg-white/40 dark:bg-stone-900/40 p-2 border border-white/60 dark:border-stone-850 group cursor-pointer">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden">
              <Image
                src="https://picsum.photos/seed/gallery-3/600/600"
                alt="Hand engraved keys"
                fill
                className="object-cover group-hover:scale-104 transition-transform duration-500"
                sizes="250px"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="relative col-span-2 md:col-span-1 rounded-[32px] overflow-hidden bg-white/40 dark:bg-stone-900/40 p-2 border border-white/60 dark:border-stone-850 group cursor-pointer">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden">
              <Image
                src="https://picsum.photos/seed/gallery-4/600/600"
                alt="Flower boutique detail"
                fill
                className="object-cover group-hover:scale-104 transition-transform duration-500"
                sizes="250px"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="relative rounded-[32px] overflow-hidden bg-white/40 dark:bg-stone-900/40 p-2 border border-white/60 dark:border-stone-850 group cursor-pointer">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden">
              <Image
                src="https://picsum.photos/seed/gallery-5/600/600"
                alt="Dry fruits custom platter"
                fill
                className="object-cover group-hover:scale-104 transition-transform duration-500"
                sizes="250px"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-3 mb-12">
          <h3 className="font-serif font-bold text-3xl sm:text-4xl text-[#4A433E] dark:text-stone-100 tracking-tight italic">
            {t.faqTitle}
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            {t.faqSubtitle}
          </p>
        </div>

        <div className="space-y-4" id="faq-accordions">
          {FAQS.map((faq) => {
            const isOpen = activeFaq === faq.id;

            return (
              <div
                key={faq.id}
                className="rounded-[24px] border border-white/60 dark:border-stone-800 bg-white/40 dark:bg-stone-900/40 backdrop-blur-md overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 hover:bg-[#FAF8F5]/60 dark:hover:bg-stone-850/40 transition-colors"
                >
                  <span className="font-serif font-bold text-xs sm:text-sm text-[#4A433E] dark:text-stone-100 leading-tight">
                    {lang === "en" ? faq.questionEn : faq.questionNp}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-stone-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#8B5E3C]" : ""}`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs text-stone-600 dark:text-stone-400 leading-relaxed border-t border-[#E8DFD8] dark:border-stone-800/60 bg-stone-50/40 dark:bg-stone-900/10">
                    {lang === "en" ? faq.answerEn : faq.answerNp}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. Newsletter Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-[40px] overflow-hidden bg-gradient-to-tr from-[#FAF8F5]/80 via-[#FAF8F5]/40 to-[#D4AF37]/15 dark:from-stone-900/90 dark:via-stone-900/50 dark:to-stone-800/35 border border-white/60 dark:border-stone-800 p-8 sm:p-12 text-center space-y-6 shadow-xl backdrop-blur-md">
          <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#8B5E3C] dark:text-[#E2C792] mx-auto">
            <Mail className="w-5 h-5" />
          </div>
          <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#4A433E] dark:text-stone-100 tracking-tight italic">
            {lang === "en"
              ? "Join Our Royal Gift Club"
              : "हाम्रो शाही उपहार क्लबमा जोडिनुहोस्"}
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-lg mx-auto leading-relaxed">
            {lang === "en"
              ? "Receive bespoke styling guides, priority access to anniversary sales, and free premium leather tags with your first hamper order."
              : "हाम्रो विशेष अफरहरू, नयाँ उपहार संकलन र विशेष छुट सम्बन्धी जानकारी तुरुन्तै प्राप्त गर्नुहोस्।"}
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="max-w-md mx-auto flex flex-col sm:flex-row gap-2 relative z-10"
          >
            <input
              type="email"
              placeholder={
                lang === "en"
                  ? "Enter your email address"
                  : "तपाईंको इमेल ठेगाना"
              }
              className="flex-1 px-5 py-3 rounded-full text-xs border border-[#E8DFD8] dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#8B5E3C] hover:bg-[#5A3E28] dark:bg-[#D4AF37] dark:hover:bg-[#E2C792] text-white dark:text-stone-950 text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-md shrink-0 cursor-pointer"
            >
              {lang === "en" ? "Subscribe" : "ग्राहक बन्नुहोस्"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
