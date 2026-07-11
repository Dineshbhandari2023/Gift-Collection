'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { X, Heart, ShoppingBag, Star, ShieldCheck, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { lang, addToCart, toggleWishlist, isInWishlist, isMounted, setView, setSelectedProductId } = useApp();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!isMounted || !product) return null;

  const t = TRANSLATIONS[lang];

  const originalPrice = product.priceNpr;
  const discount = product.discountPercent;
  const activePrice = originalPrice * (1 - discount / 100);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  const handleViewFullDetails = () => {
    setSelectedProductId(product.id);
    setView('product-details');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        {/* Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-stone-950 transition-opacity"
          id="quickview-backdrop"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="bg-white/85 dark:bg-stone-900/85 backdrop-blur-lg rounded-[32px] overflow-hidden shadow-2xl max-w-4xl w-full relative z-10 flex flex-col md:flex-row border border-white/60 dark:border-stone-850"
          id="quickview-modal-window"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-20 p-1.5 rounded-full bg-white/80 dark:bg-stone-800/80 backdrop-blur-sm border border-[#E8DFD8] dark:border-stone-700 hover:bg-[#FAF8F5] dark:hover:bg-stone-700 transition-colors text-stone-500 hover:text-[#8B5E3C] dark:hover:text-stone-100 cursor-pointer"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Product Images Gallery */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col space-y-4 bg-[#FAF8F5]/40 dark:bg-stone-950/40 border-r border-white/40">
            <div className="relative aspect-square w-full bg-white/40 dark:bg-stone-850/40 rounded-2xl overflow-hidden shadow-inner border border-white/60 dark:border-stone-800">
              <Image
                src={product.images[activeImageIndex] || product.image}
                alt={lang === 'en' ? product.nameEn : product.nameNp}
                fill
                className="object-cover"
                sizes="(max-w-768px) 100vw, 400px"
                referrerPolicy="no-referrer"
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-rose-500 text-white font-mono font-bold text-[10px] uppercase px-2.5 py-1 rounded-full shadow-sm">
                  {discount}% OFF
                </span>
              )}
            </div>

            {/* Thumbnails row */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 bg-white dark:bg-stone-850 shrink-0 transition-all cursor-pointer ${
                      activeImageIndex === idx 
                        ? 'border-[#8B5E3C] dark:border-[#E2C792] scale-102 shadow-sm' 
                        : 'border-white/40 dark:border-stone-800 hover:border-[#8B5E3C]'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.nameEn} Thumbnail ${idx}`}
                      fill
                      className="object-cover"
                      sizes="60px"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details & Purchase Controls */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between max-h-[90vh] md:max-h-none overflow-y-auto">
            <div className="space-y-4">
              {/* Categories badges */}
              <div className="flex gap-1.5 flex-wrap">
                {product.categories.slice(0, 2).map((catId) => (
                  <span key={catId} className="bg-[#D4AF37]/15 text-[#8B5E3C] dark:text-[#E2C792] text-[10px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded-full border border-[#D4AF37]/10">
                    {catId}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h3 className="font-serif font-bold text-lg sm:text-xl text-[#4A433E] dark:text-stone-50 leading-tight">
                {lang === 'en' ? product.nameEn : product.nameNp}
              </h3>

              {/* Ratings */}
              <div className="flex items-center gap-1">
                <div className="flex items-center text-[#D4AF37]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-4 h-4 ${idx < Math.floor(product.rating) ? 'fill-current' : 'opacity-30'}`}
                    />
                  ))}
                </div>
                <span className="text-xs text-stone-500 dark:text-stone-400 font-mono ml-1">
                  {product.rating} ({product.reviewsCount} {t.reviews})
                </span>
              </div>

              {/* Price block */}
              <div className="flex items-baseline gap-2 pb-1 border-b border-[#E8DFD8] dark:border-stone-800">
                <span className="text-xl font-bold text-[#8B5E3C] dark:text-[#E2C792]">
                  {t.currencySymbol} {activePrice.toLocaleString()}
                </span>
                {discount > 0 && (
                  <span className="text-sm text-stone-400 line-through">
                    {t.currencySymbol} {originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs text-[#4A433E] dark:text-stone-350 leading-relaxed font-sans">
                {lang === 'en' ? product.descriptionEn : product.descriptionNp}
              </p>

              {/* Features subset */}
              <ul className="space-y-1.5 pt-1">
                {(lang === 'en' ? product.featuresEn : product.featuresNp).slice(0, 3).map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[11px] text-stone-600 dark:text-stone-400 font-sans">
                    <span className="text-[#8B5E3C] dark:text-[#E2C792] text-xs shrink-0 mt-0.5">✔</span>
                    <span className="truncate">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Actions */}
            <div className="space-y-4 pt-6 mt-6 border-t border-[#E8DFD8] dark:border-stone-800">
              <div className="flex items-center gap-3">
                {/* Quantity Controls */}
                <div className="flex items-center border border-[#E8DFD8] dark:border-stone-700 rounded-full px-1.5 py-1 bg-white/60 dark:bg-stone-850/60 shrink-0 backdrop-blur-sm">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 rounded-full text-stone-500 hover:bg-white dark:hover:bg-stone-800 hover:text-[#8B5E3C] dark:hover:text-[#E2C792] transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-bold block w-4 h-4 flex items-center justify-center">-</span>
                  </button>
                  <span className="px-3.5 text-xs font-mono font-bold text-stone-800 dark:text-stone-200">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 rounded-full text-stone-500 hover:bg-white dark:hover:bg-stone-800 hover:text-[#8B5E3C] dark:hover:text-[#E2C792] transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-bold block w-4 h-4 flex items-center justify-center">+</span>
                  </button>
                </div>

                {/* Add to Cart button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3 bg-[#8B5E3C] hover:bg-[#5A3E28] dark:bg-[#D4AF37] dark:hover:bg-[#E2C792] text-white dark:text-stone-950 font-bold text-xs rounded-full transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#E2C792] dark:text-stone-950" />
                  {t.addToCart}
                </button>

                {/* Wishlist toggle */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3 rounded-full border transition-all shrink-0 cursor-pointer ${
                    isInWishlist(product.id)
                      ? 'bg-rose-50 border-rose-200 text-rose-500'
                      : 'border-[#E8DFD8] dark:border-stone-700 hover:bg-[#FAF8F5]/60 dark:hover:bg-stone-800 text-stone-500 dark:text-stone-400'
                  }`}
                  aria-label="Toggle Wishlist"
                >
                  <Heart className={`w-4.5 h-4.5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* View Full Product Details link */}
              <div className="flex justify-between items-center text-[10px] font-mono text-stone-400 dark:text-stone-500 pt-1.5">
                <button
                  onClick={handleViewFullDetails}
                  className="text-[#8B5E3C] dark:text-[#E2C792] font-bold hover:underline cursor-pointer"
                >
                  {lang === 'en' ? '🔍 View Full Product Page' : '🔍 विस्तृत विवरण हेर्नुहोस्'}
                </button>
                <div className="flex gap-3">
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#8B5E3C] dark:text-[#E2C792]" /> Kathmandu Same Day
                  </span>
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#8B5E3C] dark:text-[#E2C792]" /> Premium Certified
                  </span>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
