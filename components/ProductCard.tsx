'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { lang, addToCart, toggleWishlist, isInWishlist, setView, setSelectedProductId, isMounted } = useApp();

  const t = TRANSLATIONS[lang];

  if (!isMounted) {
    return (
      <div className="bg-white rounded-2xl aspect-[3/4] animate-pulse border border-stone-200" />
    );
  }

  const originalPrice = product.priceNpr;
  const discount = product.discountPercent;
  const activePrice = originalPrice * (1 - discount / 100);
  const isFavorited = isInWishlist(product.id);

  const handleCardClick = () => {
    setSelectedProductId(product.id);
    setView('product-details');
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickView(product);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group relative cursor-pointer flex flex-col justify-between bg-white/70 dark:bg-stone-900/75 rounded-[32px] border border-white/60 dark:border-stone-800/60 shadow-sm hover:shadow-lg dark:hover:shadow-2xl/10 hover:-translate-y-1 backdrop-blur-md transition-all duration-300 p-4 h-full"
      id={`product-card-${product.id}`}
    >
      
      {/* Absolute Badges */}
      <div className="absolute top-6 left-6 z-10 flex flex-col gap-1.5" onClick={(e) => e.stopPropagation()}>
        {discount > 0 && (
          <span className="bg-rose-500/90 backdrop-blur-xs text-white font-mono font-extrabold text-[9px] uppercase px-2.5 py-1 rounded-full shadow-sm">
            {discount}% OFF
          </span>
        )}
        {product.isBestSeller && (
          <span className="bg-gradient-to-tr from-[#D4AF37] to-[#F1C27B] text-stone-900 font-display font-extrabold text-[9px] uppercase px-2.5 py-1 rounded-full shadow-sm">
            BEST
          </span>
        )}
      </div>

      {/* Absolute Wishlist Button */}
      <button
        onClick={handleWishlistClick}
        className={`absolute top-6 right-6 z-10 p-2.5 rounded-xl border shadow-sm transition-all bg-white/90 dark:bg-stone-800/90 backdrop-blur-xs ${
          isFavorited
            ? 'border-rose-100 dark:border-rose-900 text-rose-500'
            : 'border-white/80 dark:border-stone-700 hover:border-[#D4AF37] dark:hover:border-[#D4AF37]/50 text-stone-400 hover:text-[#D4AF37] dark:hover:text-[#E2C792]'
        }`}
        aria-label="Toggle Wishlist"
      >
        <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
      </button>

      {/* Image Segment */}
      <div className="relative aspect-square w-full bg-[#F5F1EE] dark:bg-stone-950 rounded-[24px] overflow-hidden border border-white/40 dark:border-white/5">
        <Image
          src={product.image}
          alt={lang === 'en' ? product.nameEn : product.nameNp}
          fill
          priority={product.id <= 4}
          className="object-cover group-hover:scale-106 transition-transform duration-500"
          sizes="(max-w-768px) 100vw, (max-w-1024px) 33vw, 250px"
          referrerPolicy="no-referrer"
        />

        {/* Hover Action Screen */}
        <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={handleQuickViewClick}
            className="px-4 py-2 bg-white/95 dark:bg-stone-900/95 backdrop-blur-sm rounded-full text-[11px] font-display font-semibold shadow-md border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-100 hover:bg-[#8B5E3C] hover:text-white dark:hover:bg-[#D4AF37] dark:hover:text-stone-900 transition-all flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            {t.quickView}
          </button>
        </div>
      </div>

      {/* Info Segment */}
      <div className="pt-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1">
          {/* Categories labels */}
          <span className="text-[9px] font-mono font-bold tracking-widest text-[#8B5E3C] dark:text-[#E2C792] uppercase">
            {product.categories[0].replace('-', ' ')}
          </span>

          {/* Name */}
          <h4 className="font-display font-semibold text-xs sm:text-sm text-stone-800 dark:text-stone-200 group-hover:text-[#8B5E3C] dark:group-hover:text-[#E2C792] transition-colors line-clamp-1 leading-tight">
            {lang === 'en' ? product.nameEn : product.nameNp}
          </h4>

          {/* Rating */}
          <div className="flex items-center gap-1 text-[10px] text-stone-400 dark:text-stone-500">
            <div className="flex items-center text-[#D4AF37]">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="font-mono font-bold text-stone-600 dark:text-stone-300">{product.rating}</span>
            <span>({product.reviewsCount})</span>
          </div>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between pt-1">
          {/* Prices */}
          <div className="flex flex-col">
            <span className="text-base font-serif font-bold text-[#8B5E3C] dark:text-[#E2C792]">
              {t.currencySymbol} {activePrice.toLocaleString()}
            </span>
            {discount > 0 && (
              <span className="text-[10px] text-stone-400 line-through leading-none">
                {t.currencySymbol} {originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Quick Add to Cart button */}
          <button
            onClick={handleAddToCart}
            className="p-2 bg-[#FAF8F5] hover:bg-[#8B5E3C] hover:text-white dark:bg-stone-800/80 dark:hover:bg-[#D4AF37] text-[#8B5E3C] dark:text-[#E2C792] dark:hover:text-stone-950 border border-white/60 dark:border-stone-700 rounded-xl transition-colors shadow-sm flex items-center justify-center shrink-0"
            aria-label={t.addToCart}
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
