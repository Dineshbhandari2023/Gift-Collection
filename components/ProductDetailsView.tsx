'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, ProductReview } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { Star, Heart, ShoppingBag, Truck, ShieldCheck, Award, MessageSquare, ChevronRight, PenTool } from 'lucide-react';
import ProductCard from './ProductCard';
import Image from 'next/image';

interface ProductDetailsViewProps {
  onQuickView: (product: typeof PRODUCTS[0]) => void;
}

export default function ProductDetailsView({ onQuickView }: ProductDetailsViewProps) {
  const {
    lang,
    selectedProductId,
    addToCart,
    toggleWishlist,
    isInWishlist,
    isMounted,
    setView
  } = useApp();

  const t = TRANSLATIONS[lang];

  // Resolve current active product
  const product = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];

  // Component States
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [localReviews, setLocalReviews] = useState<ProductReview[]>(() => product.reviews);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  if (!isMounted) return null;

  const originalPrice = product.priceNpr;
  const discount = product.discountPercent;
  const activePrice = originalPrice * (1 - discount / 100);
  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) return;

    const newReview: ProductReview = {
      id: `custom-r-${Date.now()}`,
      userName: newReviewName,
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      comment: newReviewComment,
      avatar: `https://picsum.photos/seed/review-user-${Date.now()}/100/100`
    };

    setLocalReviews(prev => [newReview, ...prev]);
    setNewReviewName('');
    setNewReviewRating(5);
    setNewReviewComment('');
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 5000);
  };

  // Resolve 4 related products
  const relatedProducts = PRODUCTS.filter(
    p => p.id !== product.id && p.categories.some(cat => product.categories.includes(cat))
  ).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16" id="product-details-view">
      
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1 text-[10px] font-mono text-stone-400 uppercase tracking-widest">
        <button onClick={() => setView('home')} className="hover:text-[#8B5E3C] dark:hover:text-[#E2C792] cursor-pointer">Home</button>
        <ChevronRight className="w-3 h-3 text-stone-300" />
        <button onClick={() => setView('shop')} className="hover:text-[#8B5E3C] dark:hover:text-[#E2C792] cursor-pointer">Shop</button>
        <ChevronRight className="w-3 h-3 text-stone-300" />
        <span className="text-stone-600 dark:text-stone-300 truncate">
          {lang === 'en' ? product.nameEn : product.nameNp}
        </span>
      </div>

      {/* Main product showcase row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Image gallery (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square w-full bg-white/40 dark:bg-stone-900/40 p-2 rounded-[32px] overflow-hidden border border-white/60 dark:border-stone-850 shadow-sm backdrop-blur-md">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden">
              <Image
                src={product.images[activeImgIndex] || product.image}
                alt={lang === 'en' ? product.nameEn : product.nameNp}
                fill
                priority
                className="object-cover"
                sizes="(max-w-768px) 100vw, 600px"
                referrerPolicy="no-referrer"
              />
              {discount > 0 && (
                <span className="absolute top-6 left-6 bg-rose-500 text-white font-mono font-bold text-[10px] uppercase px-3 py-1.5 rounded-full shadow-sm z-10">
                  {discount}% OFF
                </span>
              )}
            </div>
          </div>

          {/* Thumbnails row */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`relative w-20 h-20 bg-white/60 dark:bg-stone-900/60 rounded-[18px] overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    activeImgIndex === idx 
                      ? 'border-[#8B5E3C] dark:border-[#E2C792] scale-102 shadow-sm' 
                      : 'border-white/45 dark:border-stone-800 hover:border-[#8B5E3C]/60'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.nameEn} view ${idx}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Detailed summary (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3.5">
            {/* Category badge */}
            <span className="bg-[#D4AF37]/15 text-[#8B5E3C] dark:text-[#E2C792] text-[9px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-[#D4AF37]/20">
              {product.categories[0].replace('-', ' ')}
            </span>

            {/* Title */}
            <h2 className="font-serif font-bold text-3xl text-[#4A433E] dark:text-stone-50 leading-tight">
              {lang === 'en' ? product.nameEn : product.nameNp}
            </h2>

            {/* Ratings and reviews link */}
            <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
              <div className="flex items-center text-[#D4AF37]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-4 h-4 ${idx < Math.floor(product.rating) ? 'fill-current' : 'opacity-30'}`}
                  />
                ))}
              </div>
              <span className="font-mono font-bold text-stone-700 dark:text-stone-200 ml-1">{product.rating}</span>
              <span>•</span>
              <span className="underline cursor-pointer hover:text-[#8B5E3C]">{localReviews.length} {t.reviews}</span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-5 rounded-[24px] bg-white/40 dark:bg-stone-900/60 border border-white/60 dark:border-stone-800/60 flex items-center justify-between backdrop-blur-md">
            <div className="space-y-1">
              <span className="text-2xl font-bold text-[#8B5E3C] dark:text-[#E2C792] font-mono">
                {t.currencySymbol} {activePrice.toLocaleString()}
              </span>
              {discount > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-stone-400 line-through">
                    {t.currencySymbol} {originalPrice.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-rose-500 font-mono font-bold uppercase">
                    ({lang === 'en' ? `Save ${discount}%` : `${discount}% बचत`})
                  </span>
                </div>
              )}
            </div>

            <span className={`text-[10px] font-mono font-bold uppercase px-3 py-1.5 rounded-full ${
              product.availability === 'in-stock' 
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
            }`}>
              {product.availability === 'in-stock' ? t.inStock : t.outOfStock}
            </span>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-[#4A433E] dark:text-stone-350 leading-relaxed font-sans">
            {lang === 'en' ? product.descriptionEn : product.descriptionNp}
          </p>

          {/* Bullet Features list */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-serif font-bold uppercase tracking-wider text-[#4A433E] dark:text-stone-200">
              {t.features}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(lang === 'en' ? product.featuresEn : product.featuresNp).map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-stone-600 dark:text-stone-400 font-sans">
                  <span className="text-[#8B5E3C] dark:text-[#E2C792] text-sm shrink-0 leading-none">✔</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
                  {/* Transaction Controls */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-4 border-t border-[#E8DFD8] dark:border-stone-800">
            {/* Quantity select */}
            <div className="flex items-center border border-[#E8DFD8] dark:border-stone-700 rounded-full px-2 py-1.5 bg-white/60 dark:bg-stone-850/60 shrink-0 w-full sm:w-auto justify-between sm:justify-start backdrop-blur-sm">
              <span className="text-[10.5px] font-mono text-stone-400 uppercase tracking-widest pl-2 pr-4">{t.quantity}</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-7 h-7 rounded-full bg-white dark:bg-stone-800 border border-[#E8DFD8] dark:border-stone-750 text-stone-500 hover:text-[#8B5E3C] dark:hover:text-[#E2C792] flex items-center justify-center transition-colors font-bold cursor-pointer"
                >
                  -
                </button>
                <span className="px-3 text-xs font-mono font-bold text-stone-800 dark:text-stone-200">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-7 h-7 rounded-full bg-white dark:bg-stone-800 border border-[#E8DFD8] dark:border-stone-750 text-stone-500 hover:text-[#8B5E3C] dark:hover:text-[#E2C792] flex items-center justify-center transition-colors font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart CTA */}
            <button
              onClick={handleAddToCart}
              className="w-full sm:flex-1 py-3.5 bg-[#8B5E3C] hover:bg-[#5A3E28] dark:bg-[#D4AF37] dark:hover:bg-[#E2C792] text-white dark:text-stone-950 font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#E2C792] dark:text-stone-950" />
              {t.addToCart}
            </button>

            {/* Wishlist toggle icon */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-3.5 rounded-full border transition-all shrink-0 w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer ${
                isFavorited
                  ? 'bg-rose-50 border-rose-200 text-rose-500'
                  : 'border-[#E8DFD8] dark:border-stone-700 hover:bg-[#FAF8F5]/60 dark:hover:bg-stone-800 text-stone-500 dark:text-stone-400'
              }`}
              aria-label="Toggle Wishlist"
            >
              <Heart className={`w-4.5 h-4.5 ${isFavorited ? 'fill-current' : ''}`} />
              <span className="sm:hidden text-xs font-medium">
                {isFavorited ? t.removedFromWishlist.split(' ')[0] : t.addedToWishlist.split(' ')[0]}
              </span>
            </button>
          </div>

          {/* Quick value statements */}
          <div className="grid grid-cols-3 gap-3 bg-white/40 dark:bg-stone-900/30 p-3.5 rounded-2xl text-[10.5px] text-[#4A433E] dark:text-stone-400 font-semibold border border-white/40 backdrop-blur-sm">
            <span className="flex items-center gap-1"><Truck className="w-4.5 h-4.5 text-[#8B5E3C] dark:text-[#E2C792]" /> Kathmandu Valley Same Day</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-4.5 h-4.5 text-[#8B5E3C] dark:text-[#E2C792]" /> Hand Inspected Fresh</span>
            <span className="flex items-center gap-1"><Award className="w-4.5 h-4.5 text-[#8B5E3C] dark:text-[#E2C792]" /> Custom Wooden Crate</span>
          </div>

        </div>

      </div>

      {/* Specifications Table Section */}
      <section className="space-y-4 pt-10 border-t border-[#E8DFD8] dark:border-stone-800">
        <h3 className="font-serif font-bold text-lg text-[#4A433E] dark:text-stone-50 uppercase tracking-wide">
          {t.specifications}
        </h3>
        <div className="border border-white/60 dark:border-stone-800 rounded-[24px] overflow-hidden shadow-sm bg-white/20 dark:bg-stone-900/20 backdrop-blur-md">
          <table className="w-full text-left text-xs text-stone-700 dark:text-stone-300">
            <tbody className="divide-y divide-[#E8DFD8] dark:divide-stone-800">
              {Object.entries(lang === 'en' ? product.specificationsEn : product.specificationsNp).map(([key, val]) => (
                <tr key={key} className="hover:bg-[#FAF8F5]/60 dark:hover:bg-stone-850/50 transition-colors">
                  <td className="px-5 py-3.5 font-medium bg-[#FAF8F5]/30 dark:bg-stone-900/40 w-1/3 border-r border-[#E8DFD8] dark:border-stone-800">
                    {key}
                  </td>
                  <td className="px-5 py-3.5 font-mono font-bold text-stone-600 dark:text-stone-400">
                    {val}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Reviews system (List and Form) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 border-t border-[#E8DFD8] dark:border-stone-800">
        
        {/* Left Col: Existing Reviews list (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="font-serif font-bold text-lg text-[#4A433E] dark:text-stone-50 uppercase tracking-wide flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#8B5E3C] dark:text-[#E2C792]" />
            {t.reviews} ({localReviews.length})
          </h3>

          <div className="space-y-4">
            {localReviews.length === 0 ? (
              <p className="text-xs text-stone-400 italic">
                {t.noReviewsYet}
              </p>
            ) : (
              localReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-5 rounded-[24px] border border-white/60 dark:border-stone-800/80 bg-white/40 dark:bg-stone-900/40 space-y-3 shadow-sm backdrop-blur-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 bg-[#FAF8F5]">
                        <Image
                          src={rev.avatar || 'https://picsum.photos/seed/user-placeholder/100/100'}
                          alt={rev.userName}
                          fill
                          className="object-cover"
                          sizes="32px"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <h5 className="text-xs font-serif font-bold text-stone-900 dark:text-stone-100">
                          {rev.userName}
                        </h5>
                        <span className="text-[10px] font-mono text-stone-400">
                          {rev.date}
                        </span>
                      </div>
                    </div>

                    {/* rating */}
                    <div className="flex items-center text-[#D4AF37] text-xs">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${idx < rev.rating ? 'fill-current' : 'opacity-20'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed italic">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Col: Write a Review Form (5 cols) */}
        <div className="lg:col-span-5 bg-white/40 dark:bg-stone-900/40 border border-white/60 dark:border-stone-800 p-6 rounded-[32px] h-fit space-y-4 shadow-md backdrop-blur-md">
          <h3 className="font-serif font-bold text-xs uppercase tracking-widest text-[#4A433E] dark:text-stone-50 flex items-center gap-2 border-b border-[#E8DFD8] dark:border-stone-800 pb-3">
            <PenTool className="w-4 h-4 text-[#8B5E3C]" />
            {t.writeReview}
          </h3>

          <form onSubmit={handleReviewSubmit} className="space-y-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-wider block">
                {lang === 'en' ? 'Your Name' : 'तपाईंको नाम'}
              </label>
              <input
                type="text"
                required
                value={newReviewName}
                onChange={(e) => setNewReviewName(e.target.value)}
                placeholder="e.g. Suman Neupane"
                className="w-full px-4 py-2.5 text-xs bg-white/80 dark:bg-stone-850 border border-[#E8DFD8] dark:border-stone-700 rounded-xl focus:outline-none"
              />
            </div>

            {/* Stars rating selection */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-wider block">
                {lang === 'en' ? 'Star Rating' : 'रेटिङ छनौट'}
              </label>
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, idx) => {
                  const ratingVal = idx + 1;
                  return (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setNewReviewRating(ratingVal)}
                      className={`p-1 transition-transform hover:scale-105 cursor-pointer ${
                        newReviewRating >= ratingVal ? 'text-[#D4AF37]' : 'text-stone-300 dark:text-stone-750'
                      }`}
                      aria-label={`Set rating to ${ratingVal} stars`}
                    >
                      <Star className="w-5 h-5 fill-current" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comment */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-wider block">
                {lang === 'en' ? 'Your Review' : 'तपाईंको प्रतिक्रिया'}
              </label>
              <textarea
                required
                rows={4}
                value={newReviewComment}
                onChange={(e) => setNewReviewComment(e.target.value)}
                placeholder="Detail your gifting experience..."
                className="w-full px-4 py-2.5 text-xs bg-white/80 dark:bg-stone-850 border border-[#E8DFD8] dark:border-stone-700 rounded-xl focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#8B5E3C] hover:bg-[#5A3E28] dark:bg-[#D4AF37] dark:hover:bg-[#E2C792] text-white dark:text-stone-950 font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-md cursor-pointer"
            >
              {lang === 'en' ? 'Publish Review' : 'प्रतिक्रिया पेश गर्नुहोस्'}
            </button>

            {reviewSubmitted && (
              <p className="text-emerald-500 text-xs text-center font-semibold pt-1">
                🎉 {lang === 'en' ? 'Review published successfully!' : 'प्रतिक्रिया सफलतापूर्वक प्रकाशित भयो!'}
              </p>
            )}
          </form>
        </div>

      </section>

      {/* Related Products carousel */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-10 border-t border-[#E8DFD8] dark:border-stone-800">
          <h3 className="font-serif font-bold text-lg text-[#4A433E] dark:text-stone-50 uppercase tracking-wide">
            {t.relatedProducts}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
