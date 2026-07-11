"use client";

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { TRANSLATIONS } from "../data/translations";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const {
    theme,
    lang,
    cart,
    wishlist,
    view,
    searchQuery,
    setView,
    setSearchQuery,
    toggleTheme,
    toggleLanguage,
    setCartOpen,
    setWishlistOpen,
    isMounted,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchQuery);

  const t = TRANSLATIONS[lang];

  // Calculate cart count
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const navItems = [
    { id: "home", label: t.navHome },
    { id: "shop", label: t.navShop },
    { id: "categories", label: t.navCategories },
    // { id: 'bestsellers', label: t.navBestSellers },
    { id: "offers", label: t.navOffers },
    // { id: "about", label: t.navAbout },
    // { id: "contact", label: t.navContact },
  ] as const;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    setView("shop");
  };

  const handleNavItemClick = (id: (typeof navItems)[number]["id"]) => {
    setView(id);
    setMobileMenuOpen(false);
  };

  if (!isMounted) {
    return (
      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-stone-200 h-20">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-amber-500/15 flex items-center justify-center text-amber-600">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-display font-semibold text-lg tracking-tight">
              Neupane Gift
            </span>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white/60 dark:bg-stone-900/60 backdrop-blur-lg border-b border-[#E8DFD8] dark:border-stone-850 shadow-sm transition-all duration-300">
      {/* Top Bar for alerts / highlights */}
      <div className="w-full bg-[#8B5E3C] dark:bg-[#5A3E28] text-white text-[11px] font-mono tracking-wider py-1.5 px-4 text-center flex justify-between items-center max-w-7xl mx-auto rounded-b-xl shadow-sm">
        <div className="hidden md:block opacity-90">
          📍 {t.storeAddressVal.split("(")[0]}
        </div>
        <div className="mx-auto md:mx-0 flex items-center gap-2">
          <span className="font-medium">
            ✨ FREE DELIVERY IN KATHMANDU VALLEY | वैशाख अफर सुरु ✨
          </span>
        </div>
        <div className="hidden md:block opacity-90">
          📞 {t.phone}: +977-1-5544332
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Brand */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => handleNavItemClick("home")}
            id="nav-logo"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F1C27B] p-[1.5px] shadow-lg flex items-center justify-center transition-transform group-hover:rotate-12 duration-300">
              <div className="w-full h-full rounded-full bg-white dark:bg-stone-900 flex items-center justify-center">
                <span className="font-serif font-extrabold text-lg text-[#8B5E3C] dark:text-[#E2C792]">
                  N
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <h1 className="font-serif font-bold text-lg sm:text-xl tracking-tighter leading-none text-[#8B5E3C] dark:text-[#E2C792] uppercase">
                NEUPANE{" "}
                <span className="font-light text-stone-500 dark:text-stone-300">
                  COLLECTION
                </span>
              </h1>
              <span className="text-[9px] uppercase tracking-widest font-mono text-stone-400 dark:text-stone-500 mt-0.5">
                Premium Gift Showroom
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex space-x-1" id="desktop-nav-menu">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavItemClick(item.id)}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-200 ${
                  view === item.id ||
                  (item.id === "shop" && view === "product-details")
                    ? "bg-[#D4AF37]/15 text-[#8B5E3C] dark:text-[#E2C792] font-bold border-b border-[#D4AF37]/40 shadow-inner"
                    : "text-[#4A433E] dark:text-stone-300 hover:text-[#D4AF37] dark:hover:text-[#E2C792] hover:bg-[#FAF8F5]/80 dark:hover:bg-stone-850/80"
                }`}
                id={`nav-link-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Search Bar - Center Right */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex items-center relative max-w-xs xl:max-w-sm w-full mx-4"
            id="desktop-search-form"
          >
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-4 pr-10 py-2 text-xs rounded-full border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all shadow-inner"
            />
            <button
              type="submit"
              className="absolute right-3 text-stone-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
              aria-label="Search Submit"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Actions: Theme, Lang, Wishlist, Cart, Mobile Menu */}
          <div className="flex items-center gap-1 sm:gap-2.5" id="nav-actions">
            {/* Language Toggle (EN/NP) */}
            {/* <button
              onClick={toggleLanguage}
              className="px-2.5 py-1.5 rounded-xl text-[11px] font-mono font-bold tracking-wider border border-[#E8DFD8] dark:border-stone-800 hover:bg-[#FAF8F5] dark:hover:bg-stone-800/80 transition-all flex items-center gap-1 text-stone-700 dark:text-stone-300"
              title="Change Language"
              id="lang-toggle-btn"
            >
              <span
                className={
                  lang === "en"
                    ? "text-[#8B5E3C] dark:text-[#E2C792] font-extrabold"
                    : "opacity-60"
                }
              >
                EN
              </span>
              <span className="text-stone-300">|</span>
              <span
                className={
                  lang === "np"
                    ? "text-[#8B5E3C] dark:text-[#E2C792] font-extrabold"
                    : "opacity-60"
                }
              >
                नेपाली
              </span>
            </button>

            {/* Theme Toggle */}
            {/* <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-[#E8DFD8] dark:border-stone-800 hover:bg-[#FAF8F5] dark:hover:bg-stone-800/80 transition-all text-[#8B5E3C] dark:text-[#E2C792]"
              aria-label="Toggle Theme"
              id="theme-toggle-btn"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>*/}

            {/* Wishlist Button */}
            <button
              onClick={() => setWishlistOpen(true)}
              className="p-2.5 relative rounded-xl border border-[#E8DFD8] dark:border-stone-800 hover:bg-[#FAF8F5] dark:hover:bg-stone-800/80 transition-all text-stone-600 dark:text-stone-300"
              aria-label="View Wishlist"
              id="wishlist-drawer-btn"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              className="p-2.5 relative rounded-xl border border-[#D4AF37]/30 bg-[#FAF8F5] dark:bg-stone-800/50 hover:bg-[#8B5E3C] hover:text-white dark:hover:bg-[#D4AF37] dark:hover:text-stone-950 text-[#8B5E3C] dark:text-[#E2C792] transition-all"
              aria-label="View Cart"
              id="cart-drawer-btn"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#8B5E3C] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 lg:hidden rounded-xl border border-[#E8DFD8] dark:border-stone-800 hover:bg-[#FAF8F5] dark:hover:bg-stone-800/80 text-[#8B5E3C] dark:text-[#E2C792]"
              aria-label="Toggle Mobile Menu"
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search - Visible only under MD breakpoint */}
      <div className="md:hidden border-t border-stone-100 dark:border-stone-800/80 px-4 py-2.5 bg-stone-50 dark:bg-stone-900/60">
        <form
          onSubmit={handleSearchSubmit}
          className="flex items-center relative w-full"
        >
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-4 pr-10 py-1.5 text-xs rounded-full border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none"
          />
          <button
            type="submit"
            className="absolute right-3 text-stone-400"
            aria-label="Search Submit Mobile"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden shadow-lg"
            id="mobile-nav-drawer"
          >
            <div className="px-4 py-3.5 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavItemClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    view === item.id
                      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold"
                      : "text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
                  }`}
                  id={`mobile-nav-link-${item.id}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
