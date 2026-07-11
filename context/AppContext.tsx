'use client';
/* eslint-disable react-hooks/set-state-in-effect */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, PRODUCTS } from '../data/products';

export type ActiveView = 'home' | 'shop' | 'categories' | 'bestsellers' | 'offers' | 'product-details' | 'about' | 'contact';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface AppContextType {
  theme: 'light' | 'dark';
  lang: 'en' | 'np';
  cart: CartItem[];
  wishlist: number[];
  view: ActiveView;
  selectedProductId: number | null;
  searchQuery: string;
  cartOpen: boolean;
  wishlistOpen: boolean;
  isMounted: boolean;
  toggleTheme: () => void;
  toggleLanguage: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  setView: (view: ActiveView) => void;
  setSelectedProductId: (id: number | null) => void;
  setSearchQuery: (query: string) => void;
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  notification: string | null;
  showNotification: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [lang, setLang] = useState<'en' | 'np'>('en');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [view, setViewInternal] = useState<ActiveView>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Scroll to top on view changes
  const setView = (newView: ActiveView) => {
    setViewInternal(newView);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // Load state from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('neupane_theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }

    const savedLang = localStorage.getItem('neupane_lang') as 'en' | 'np';
    if (savedLang) setLang(savedLang);

    const savedCart = localStorage.getItem('neupane_cart');
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        // Map stored basic info back to the actual rich Product object to avoid stale references
        const richCart = parsed.map((item: { productId: number; quantity: number }) => {
          const product = PRODUCTS.find(p => p.id === item.productId);
          return product ? { product, quantity: item.quantity } : null;
        }).filter(Boolean) as CartItem[];
        setCart(richCart);
      } catch (e) {
        console.error('Failed to parse cart from localstorage', e);
      }
    }

    const savedWishlist = localStorage.getItem('neupane_wishlist');
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error('Failed to parse wishlist from localstorage', e);
      }
    }

    setIsMounted(true);
  }, []);

  // Sync Theme changes
  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('neupane_theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  };

  // Sync Language changes
  const toggleLanguage = () => {
    const nextLang = lang === 'en' ? 'np' : 'en';
    setLang(nextLang);
    localStorage.setItem('neupane_lang', nextLang);
  };

  // Add Item to Cart
  const addToCart = (product: Product, quantity = 1) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.product.id === product.id);
      let newCart;
      if (existingIndex > -1) {
        newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
      } else {
        newCart = [...prevCart, { product, quantity }];
      }
      localStorage.setItem('neupane_cart', JSON.stringify(newCart.map(item => ({
        productId: item.product.id,
        quantity: item.quantity
      }))));
      return newCart;
    });
    showNotification(lang === 'en' ? 'Successfully added to cart!' : 'सफलतापूर्वक कार्टमा थपियो!');
  };

  // Remove Item from Cart
  const removeFromCart = (productId: number) => {
    setCart(prevCart => {
      const newCart = prevCart.filter(item => item.product.id !== productId);
      localStorage.setItem('neupane_cart', JSON.stringify(newCart.map(item => ({
        productId: item.product.id,
        quantity: item.quantity
      }))));
      return newCart;
    });
  };

  // Update Cart Quantity
  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart => {
      const newCart = prevCart.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      localStorage.setItem('neupane_cart', JSON.stringify(newCart.map(item => ({
        productId: item.product.id,
        quantity: item.quantity
      }))));
      return newCart;
    });
  };

  // Clear entire Cart
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('neupane_cart');
  };

  // Toggle Wishlist Item
  const toggleWishlist = (productId: number) => {
    let msg = '';
    setWishlist(prevWishlist => {
      const exists = prevWishlist.includes(productId);
      let nextWishlist;
      if (exists) {
        nextWishlist = prevWishlist.filter(id => id !== productId);
        msg = lang === 'en' ? 'Removed from wishlist!' : 'इच्छासूचीबाट हटाइयो!';
      } else {
        nextWishlist = [...prevWishlist, productId];
        msg = lang === 'en' ? 'Saved to wishlist!' : 'इच्छासूचीमा सुरक्षित गरियो!';
      }
      localStorage.setItem('neupane_wishlist', JSON.stringify(nextWishlist));
      showNotification(msg);
      return nextWishlist;
    });
  };

  // Check if item is in wishlist
  const isInWishlist = (productId: number) => {
    return wishlist.includes(productId);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        lang,
        cart,
        wishlist,
        view,
        selectedProductId,
        searchQuery,
        cartOpen,
        wishlistOpen,
        isMounted,
        toggleTheme,
        toggleLanguage,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        setView,
        setSelectedProductId,
        setSearchQuery,
        setCartOpen,
        setWishlistOpen,
        notification,
        showNotification
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
