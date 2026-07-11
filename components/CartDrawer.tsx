'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';
import { X, Trash2, Plus, Minus, ShoppingBag, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

export default function CartDrawer() {
  const {
    lang,
    cart,
    cartOpen,
    setCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    isMounted,
    setView
  } = useApp();

  const t = TRANSLATIONS[lang];

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => {
    const activePrice = item.product.priceNpr * (1 - item.product.discountPercent / 100);
    return sum + (activePrice * item.quantity);
  }, 0);

  const totalItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const handleCheckout = () => {
    alert(lang === 'en' 
      ? `Thank you for your order! This is a static luxury demo. We would process your cart value of Rs. ${subtotal.toLocaleString()} shortly.`
      : `अर्डर गर्नुभएकोमा धन्यवाद! यो एक प्रिमियम डेमो मात्र हो। हामी तपाईंको रू. ${subtotal.toLocaleString()} को अर्डर छिट्टै प्रशोधन गर्नेछौं।`
    );
    clearCart();
    setCartOpen(false);
  };

  const handleShopRedirect = () => {
    setView('shop');
    setCartOpen(false);
  };

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-stone-950 z-50 transition-opacity"
            id="cart-drawer-backdrop"
          />

          {/* Sliding Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white/85 dark:bg-stone-900/85 backdrop-blur-lg z-50 shadow-2xl flex flex-col border-l border-white/60 dark:border-stone-850"
            id="cart-drawer-panel"
          >
            {/* Header */}
            <div className="p-5 border-b border-[#E8DFD8] dark:border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#8B5E3C] dark:text-[#E2C792]" />
                <h3 className="font-serif font-bold text-[#4A433E] dark:text-stone-100 text-base">
                  {t.cart} ({totalItemCount})
                </h3>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#FAF8F5] dark:hover:bg-stone-800 transition-colors text-stone-400 hover:text-[#8B5E3C] dark:hover:text-[#E2C792] cursor-pointer"
                aria-label="Close Cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white/60 dark:bg-stone-800/50 flex items-center justify-center text-stone-300 dark:text-stone-700 shadow-inner">
                    <ShoppingBag className="w-8 h-8 text-stone-400" />
                  </div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed max-w-xs font-sans">
                    {t.emptyCart}
                  </p>
                  <button
                    onClick={handleShopRedirect}
                    className="px-5 py-2.5 bg-[#8B5E3C] hover:bg-[#5A3E28] dark:bg-[#D4AF37] dark:hover:bg-[#E2C792] text-white dark:text-stone-950 font-bold text-xs rounded-full transition-all shadow-md cursor-pointer"
                  >
                    {t.navShop}
                  </button>
                </div>
              ) : (
                cart.map((item) => {
                  const originalPrice = item.product.priceNpr;
                  const discount = item.product.discountPercent;
                  const activePrice = originalPrice * (1 - discount / 100);

                  return (
                    <div
                      key={item.product.id}
                      className="flex gap-4 p-3 rounded-2xl border border-white/60 dark:border-stone-800 bg-white/40 dark:bg-stone-850/40 hover:shadow-sm transition-all"
                    >
                      {/* Image Thumbnail */}
                      <div className="relative w-20 h-20 bg-[#FAF8F5] dark:bg-stone-800 rounded-xl overflow-hidden shrink-0 border border-[#E8DFD8] dark:border-stone-750">
                        <Image
                          src={item.product.image}
                          alt={lang === 'en' ? item.product.nameEn : item.product.nameNp}
                          fill
                          className="object-cover"
                          sizes="80px"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Item details */}
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <h4 className="text-xs font-serif font-bold text-stone-950 dark:text-stone-100 truncate">
                            {lang === 'en' ? item.product.nameEn : item.product.nameNp}
                          </h4>
                          <div className="flex items-center gap-1.5 mt-1">
                            <span className="text-xs font-mono font-bold text-[#8B5E3C] dark:text-[#E2C792]">
                              {t.currencySymbol} {activePrice.toLocaleString()}
                            </span>
                            {discount > 0 && (
                              <span className="text-[10px] text-stone-400 line-through">
                                {t.currencySymbol} {originalPrice.toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Quantity Adjustments */}
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-[#E8DFD8] dark:border-stone-700 rounded-full bg-white dark:bg-stone-800 scale-90 origin-left overflow-hidden">
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                              className="px-2.5 py-1 text-stone-500 dark:text-stone-400 hover:text-[#8B5E3C] dark:hover:text-[#E2C792] transition-colors cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-1.5 text-xs font-mono font-bold text-stone-800 dark:text-stone-200">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                              className="px-2.5 py-1 text-stone-500 dark:text-stone-400 hover:text-[#8B5E3C] dark:hover:text-[#E2C792] transition-colors cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1.5 rounded-full text-stone-400 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-500/5 transition-colors cursor-pointer"
                            title="Remove item"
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

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-[#E8DFD8] dark:border-stone-800 bg-white/40 dark:bg-stone-900/60 backdrop-blur-md">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                    {t.subtotal}
                  </span>
                  <span className="text-base font-serif font-bold text-stone-950 dark:text-white">
                    {t.currencySymbol} {subtotal.toLocaleString()}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <button
                    onClick={handleCheckout}
                    className="w-full py-3 bg-[#8B5E3C] hover:bg-[#5A3E28] dark:bg-[#D4AF37] dark:hover:bg-[#E2C792] text-white dark:text-stone-950 font-bold text-xs rounded-full transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#E2C792] dark:text-stone-950" />
                    {t.checkoutBtn}
                  </button>

                  <button
                    onClick={() => setCartOpen(false)}
                    className="w-full py-2.5 border border-[#E8DFD8] dark:border-stone-700 hover:bg-[#FAF8F5]/60 dark:hover:bg-stone-800 text-stone-600 dark:text-stone-300 font-medium text-xs rounded-full transition-all cursor-pointer"
                  >
                    {lang === 'en' ? 'Continue Gifting' : 'थप उपहार खोज्नुहोस्'}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
