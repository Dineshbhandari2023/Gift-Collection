'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { Search, SlidersHorizontal, ArrowUpDown, RefreshCw } from 'lucide-react';
import ProductCard from './ProductCard';

interface ShopViewProps {
  onQuickView: (product: typeof PRODUCTS[0]) => void;
}

export default function ShopView({ onQuickView }: ShopViewProps) {
  const { lang, searchQuery, setSearchQuery, isMounted } = useApp();

  const t = TRANSLATIONS[lang];

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(15000);
  const [sortOption, setSortOption] = useState<string>('popular');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  // Sync global search with local state during render
  const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  if (searchQuery !== prevSearchQuery) {
    setPrevSearchQuery(searchQuery);
    setLocalSearch(searchQuery);
    setCurrentPage(1);
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setMaxPrice(15000);
    setSortOption('popular');
    setSearchQuery('');
    setLocalSearch('');
    setCurrentPage(1);
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // 1. Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        p =>
          p.nameEn.toLowerCase().includes(q) ||
          p.nameNp.includes(q) ||
          p.descriptionEn.toLowerCase().includes(q) ||
          p.descriptionNp.includes(q)
      );
    }

    // 2. Category Filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.categories.includes(selectedCategory));
    }

    // 3. Price Filter
    result = result.filter(p => {
      const discountedPrice = p.priceNpr * (1 - p.discountPercent / 100);
      return discountedPrice <= maxPrice;
    });

    // 4. Sorting
    if (sortOption === 'price-asc') {
      result.sort((a, b) => {
        const pA = a.priceNpr * (1 - a.discountPercent / 100);
        const pB = b.priceNpr * (1 - b.discountPercent / 100);
        return pA - pB;
      });
    } else if (sortOption === 'price-desc') {
      result.sort((a, b) => {
        const pA = a.priceNpr * (1 - a.discountPercent / 100);
        const pB = b.priceNpr * (1 - b.discountPercent / 100);
        return pB - pA;
      });
    } else if (sortOption === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // Popular (Bestsellers first, then by review count)
      result.sort((a, b) => {
        if (a.isBestSeller && !b.isBestSeller) return -1;
        if (!a.isBestSeller && b.isBestSeller) return 1;
        return b.reviewsCount - a.reviewsCount;
      });
    }

    return result;
  }, [searchQuery, selectedCategory, maxPrice, sortOption]);

  // Paginated Subset
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;

  if (!isMounted) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8" id="shop-view">
      
      {/* Search & Top Filters Header */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-[#E8DFD8] dark:border-stone-800 pb-6">
        <div className="text-center md:text-left">
          <h2 className="font-serif font-bold text-3xl text-[#4A433E] dark:text-stone-50 tracking-tight italic">
            {lang === 'en' ? 'Bespoke Gift Showroom' : 'प्रिमियम उपहार सोरुम'}
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            {filteredProducts.length} {t.resultsFound}
          </p>
        </div>

        {/* Local Search bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md flex items-center">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-4 pr-12 py-3 text-xs bg-white/60 dark:bg-stone-900/60 border border-[#E8DFD8] dark:border-stone-800 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#8B5E3C] rounded-full shadow-inner backdrop-blur-sm"
          />
          <button
            type="submit"
            className="absolute right-4 text-stone-400 hover:text-[#8B5E3C] dark:hover:text-[#E2C792] transition-colors cursor-pointer"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Grid: Filters Panel & Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Filter panel (3 cols desktop) */}
        <div className="lg:col-span-3 space-y-6 lg:sticky lg:top-28 h-fit bg-white/40 dark:bg-stone-900/40 backdrop-blur-md p-6 rounded-[32px] border border-white/60 dark:border-stone-850 shadow-sm">
          
          <div className="flex items-center justify-between border-b border-[#E8DFD8] dark:border-stone-850 pb-3">
            <span className="text-xs font-serif font-bold uppercase tracking-wider text-[#4A433E] dark:text-stone-100 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#8B5E3C] dark:text-[#E2C792]" />
              {lang === 'en' ? 'Adjust Filters' : 'फिल्टरहरू मिलाउनुहोस्'}
            </span>
            <button
              onClick={handleResetFilters}
              className="text-[10px] font-mono font-bold uppercase text-stone-400 hover:text-rose-500 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              {lang === 'en' ? 'Reset' : 'रिसेट'}
            </button>
          </div>

          {/* 1. Category selector */}
          <div className="space-y-2.5">
            <label className="text-[10px] font-mono font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest block">
              {t.filterCategory}
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full text-xs px-3 py-2.5 bg-[#FAF8F5]/80 dark:bg-stone-850/80 border border-[#E8DFD8] dark:border-stone-700 rounded-xl text-stone-850 dark:text-stone-100 focus:outline-none"
            >
              <option value="all">{t.allCategories}</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {lang === 'en' ? cat.nameEn : cat.nameNp}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Max Price slider */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-baseline">
              <label className="text-[10px] font-mono font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest block">
                {t.filterPrice}
              </label>
              <span className="text-xs font-mono font-bold text-[#8B5E3C] dark:text-[#E2C792]">
                {t.currencySymbol} {maxPrice.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={1000}
              max={15000}
              step={500}
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="w-full accent-[#8B5E3C] cursor-pointer h-1.5 bg-stone-100 dark:bg-stone-850 rounded-lg"
            />
            <div className="flex justify-between text-[9px] font-mono text-stone-400">
              <span>{t.currencySymbol} 1,000</span>
              <span>{t.currencySymbol} 15,000</span>
            </div>
          </div>

          {/* 3. Sort Options */}
          <div className="space-y-2.5">
            <label className="text-[10px] font-mono font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest block">
              <span className="flex items-center gap-1.5">
                <ArrowUpDown className="w-3.5 h-3.5" />
                {t.filterSort}
              </span>
            </label>
            <div className="flex flex-col gap-1.5">
              {[
                { value: 'popular', label: t.sortPopular },
                { value: 'rating', label: t.sortRating },
                { value: 'price-asc', label: t.sortPriceAsc },
                { value: 'price-desc', label: t.sortPriceDesc }
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    setSortOption(opt.value);
                    setCurrentPage(1);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    sortOption === opt.value
                      ? 'bg-[#D4AF37]/15 text-[#8B5E3C] dark:text-[#E2C792] font-bold border-b border-[#D4AF37]/20 shadow-inner'
                      : 'text-[#4A433E] dark:text-stone-300 hover:bg-[#FAF8F5]/60 dark:hover:bg-stone-800/40 hover:text-[#8B5E3C] dark:hover:text-[#E2C792]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Grid and Pagination */}
        <div className="lg:col-span-9 space-y-8 flex flex-col justify-between">
          
          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-24 bg-white/40 dark:bg-stone-900/40 rounded-[32px] border border-white/60 dark:border-stone-800 p-8 space-y-4 backdrop-blur-md">
              <div className="w-16 h-16 rounded-full bg-white/60 dark:bg-stone-800/40 flex items-center justify-center text-stone-300 dark:text-stone-700 mx-auto text-xl">
                🔍
              </div>
              <h3 className="font-serif font-bold text-[#4A433E] dark:text-stone-150">
                {lang === 'en' ? 'No Gifts Found' : 'कुनै उपहार फेला परेन'}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 max-w-sm mx-auto">
                {lang === 'en'
                  ? 'We couldn\'t find any gifts matching your exact criteria. Try broadening your keywords or resetting filters!'
                  : 'हामीले तपाईंको मापदण्डसँग मिल्ने उपहार फेला पार्न सकेनौं। कृपया रिसेट गर्नुहोस् वा अन्य शब्द खोजी हेर्नुहोस्।'}
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 bg-[#8B5E3C] hover:bg-[#5A3E28] dark:bg-[#D4AF37] dark:hover:bg-[#E2C792] text-white dark:text-stone-950 font-bold text-xs rounded-full transition-all shadow-md cursor-pointer"
              >
                {t.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {paginatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 border-t border-[#E8DFD8] dark:border-stone-800 pt-6 mt-8">
              {/* Previous page */}
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-[#E8DFD8] dark:border-stone-700 text-xs rounded-full disabled:opacity-40 hover:bg-[#FAF8F5]/60 dark:hover:bg-stone-850 text-[#4A433E] dark:text-stone-200 font-medium transition-all cursor-pointer"
              >
                {lang === 'en' ? 'Prev' : 'अघिल्लो'}
              </button>

              {/* Page Numbers */}
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pNum = idx + 1;
                  return (
                    <button
                      key={pNum}
                      onClick={() => setCurrentPage(pNum)}
                      className={`w-8 h-8 flex items-center justify-center text-xs font-mono font-bold rounded-full transition-all cursor-pointer ${
                        currentPage === pNum
                          ? 'bg-[#8B5E3C] text-white dark:bg-[#D4AF37] dark:text-stone-950 shadow-md'
                          : 'text-[#4A433E] dark:text-stone-400 hover:bg-white/60 dark:hover:bg-stone-800'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
              </div>

              {/* Next page */}
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-[#E8DFD8] dark:border-stone-700 text-xs rounded-full disabled:opacity-40 hover:bg-[#FAF8F5]/60 dark:hover:bg-stone-850 text-[#4A433E] dark:text-stone-200 font-medium transition-all cursor-pointer"
              >
                {lang === 'en' ? 'Next' : 'अर्को'}
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
