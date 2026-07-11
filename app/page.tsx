'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';
import WishlistDrawer from '../components/WishlistDrawer';
import QuickViewModal from '../components/QuickViewModal';

// Subviews
import HomeView from '../components/HomeView';
import ShopView from '../components/ShopView';
import CategoriesView from '../components/CategoriesView';
import BestSellersView from '../components/BestSellersView';
import OffersView from '../components/OffersView';
import ProductDetailsView from '../components/ProductDetailsView';
import AboutView from '../components/AboutView';
import ContactView from '../components/ContactView';

// Icons
import { MessageSquare, ArrowUp, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Home() {
  const { view, isMounted } = useApp();
  const [quickViewProduct, setQuickViewProduct] = useState<typeof PRODUCTS[0] | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor Scroll for Back to Top Button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to Top of screen on View Change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 flex flex-col items-center justify-center text-stone-400 font-mono text-xs space-y-4">
        <div className="w-10 h-10 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
        <p className="animate-pulse">Loading Neupane Gift Collection...</p>
      </div>
    );
  }

  // Handle Quick View clicks
  const handleOpenQuickView = (product: typeof PRODUCTS[0]) => {
    setQuickViewProduct(product);
  };

  const handleCloseQuickView = () => {
    setQuickViewProduct(null);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render correct sub-view
  const renderActiveView = () => {
    switch (view) {
      case 'home':
        return <HomeView onQuickView={handleOpenQuickView} />;
      case 'shop':
        return <ShopView onQuickView={handleOpenQuickView} />;
      case 'categories':
        return <CategoriesView onQuickView={handleOpenQuickView} />;
      case 'bestsellers':
        return <BestSellersView onQuickView={handleOpenQuickView} />;
      case 'offers':
        return <OffersView onQuickView={handleOpenQuickView} />;
      case 'product-details':
        return <ProductDetailsView onQuickView={handleOpenQuickView} />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView onQuickView={handleOpenQuickView} />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-200 flex flex-col relative transition-colors duration-300">
      
      {/* 1. Sticky Navigation Bar */}
      <Navbar />

      {/* 2. Main content segment */}
      <main className="flex-grow pt-24 min-h-[70vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Footer */}
      <Footer />

      {/* 4. Overlay Cart & Wishlist Drawers */}
      <CartDrawer />
      <WishlistDrawer />

      {/* 5. Quick View Popup Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={handleCloseQuickView}
      />

      {/* 6. Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3" id="floating-action-triggers">
        {/* Back to Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={handleScrollToTop}
              className="p-3 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:text-amber-500 dark:hover:text-amber-400 rounded-full border border-stone-200 dark:border-stone-800 shadow-lg hover:shadow-xl transition-all cursor-pointer"
              title="Scroll back to top"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Sticky Direct WhatsApp Chat Support */}
        <motion.a
          href="https://wa.me/9779851123456?text=Hello%20Neupane%20Gift%20Collection%2C%20I%20would%20like%20to%20inquire%20about%20a%2520gift%20hamper."
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all relative group cursor-pointer"
          title="Direct WhatsApp Support"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 fill-current" />
          
          {/* Pulsing beacon */}
          <span className="absolute top-0 right-0 w-3 h-3 bg-amber-400 rounded-full animate-ping border-2 border-emerald-500" />
          <span className="absolute top-0 right-0 w-3 h-3 bg-amber-400 rounded-full border-2 border-emerald-500" />

          {/* Help Tooltip */}
          <span className="absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1 bg-stone-900 text-white text-[10px] font-mono rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-md pointer-events-none flex items-center gap-1 border border-stone-800">
            <Sparkles className="w-3 h-3 text-amber-400" /> Ask Jhamsikhel Concierge
          </span>
        </motion.a>
      </div>

    </div>
  );
}
