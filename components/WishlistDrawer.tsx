'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

export default function WishlistDrawer() {
  const {
    lang,
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    isMounted,
    setView
  } = useApp();

  const t = TRANSLATIONS[lang];

  // Retrieve saved products
  const savedProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  const handleShopRedirect = () => {
    setView('shop');
    setWishlistOpen(false);
  };

  const handleAddToCart = (product: typeof PRODUCTS[0]) => {
    addToCart(product, 1);
  };

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 bg-stone-950 z-50 transition-opacity"
            id="wishlist-drawer-backdrop"
          />

          {/* Sliding Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white/85 dark:bg-stone-900/85 backdrop-blur-lg z-50 shadow-2xl flex flex-col border-l border-white/60 dark:border-stone-850"
            id="wishlist-drawer-panel"
          >
            {/* Header */}
            <div className="p-5 border-b border-[#E8DFD8] dark:border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                <h3 className="font-serif font-bold text-[#4A433E] dark:text-stone-100 text-base">
                  {t.wishlist} ({savedProducts.length})
                </h3>
              </div>
              <button
                onClick={() => setWishlistOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#FAF8F5] dark:hover:bg-stone-800 transition-colors text-stone-400 hover:text-[#8B5E3C] dark:hover:text-[#E2C792] cursor-pointer"
                aria-label="Close Wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Wishlist Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white/60 dark:bg-stone-800/50 flex items-center justify-center text-stone-350 dark:text-stone-700 shadow-inner">
                    <Heart className="w-8 h-8 text-rose-400" />
                  </div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed max-w-xs font-sans">
                    {t.emptyWishlist}
                  </p>
                  <button
                    onClick={handleShopRedirect}
                    className="px-5 py-2.5 bg-[#8B5E3C] hover:bg-[#5A3E28] dark:bg-[#D4AF37] dark:hover:bg-[#E2C792] text-white dark:text-stone-950 font-bold text-xs rounded-full transition-all shadow-md cursor-pointer"
                  >
                    {t.navShop}
                  </button>
                </div>
              ) : (
                savedProducts.map((product) => {
                  const originalPrice = product.priceNpr;
                  const discount = product.discountPercent;
                  const activePrice = originalPrice * (1 - discount / 100);

                  return (
                    <div
                      key={product.id}
                      className="flex gap-4 p-3 rounded-2xl border border-white/60 dark:border-stone-800 bg-white/40 dark:bg-stone-850/40 hover:shadow-sm transition-all"
                    >
                      {/* Image Thumbnail */}
                      <div className="relative w-20 h-20 bg-[#FAF8F5] dark:bg-stone-800 rounded-xl overflow-hidden shrink-0 border border-[#E8DFD8] dark:border-stone-750">
                        <Image
                          src={product.image}
                          alt={lang === 'en' ? product.nameEn : product.nameNp}
                          fill
                          className="object-cover"
                          sizes="80px"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Detail Column */}
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <h4 className="text-xs font-serif font-bold text-stone-950 dark:text-stone-100 truncate">
                            {lang === 'en' ? product.nameEn : product.nameNp}
                          </h4>
                          <div className="flex items-center gap-1.5 mt-1">
                            <span className="text-xs font-mono font-bold text-[#8B5E3C] dark:text-[#E2C792]">
                              {t.currencySymbol} {activePrice.toLocaleString()}
                            </span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between mt-2">
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="px-4 py-1.5 bg-[#8B5E3C] hover:bg-[#5A3E28] dark:bg-[#D4AF37] dark:hover:bg-[#E2C792] text-white dark:text-stone-950 font-bold text-[10px] rounded-full transition-all flex items-center gap-1.5 cursor-pointer"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            {t.addToCart.split(' ')[0]}
                          </button>

                          <button
                            onClick={() => toggleWishlist(product.id)}
                            className="p-1.5 rounded-full text-stone-400 hover:text-rose-500 hover:bg-rose-500/5 transition-all cursor-pointer"
                            title="Remove from favorites"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
