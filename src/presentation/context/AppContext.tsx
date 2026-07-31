import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem } from '../../domain/entities/CartItem';
import { Product } from '../../domain/entities/Product';

// 🟢 1. Definimos la interfaz para el Usuario
export interface User {
  name?: string;
  nombre?: string;
  email?: string;
  [key: string]: any;
}

interface AppContextType {
  isLoggedIn: boolean;
  setLoggedIn: (v: boolean) => void;
  user: User | null;                          // 👈 Agregado
  setUser: (user: User | null) => void;       // 👈 Agregado
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQty: (productId: number, qty: number) => void;
  cartCount: number;
  wishlist: number[];
  toggleWishlist: (id: number) => void;
}

const AppContext = createContext<AppContextType>({} as AppContextType);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null); // 🟢 2. Estado del usuario
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const exists = prev.find(i => i.product.id === product.id);
      if (exists) return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(i => i.product.id !== productId));
  };

  const updateQty = (productId: number, qty: number) => {
    if (qty < 1) { removeFromCart(productId); return; }
    setCart(prev => prev.map(i => i.product.id === productId ? { ...i, quantity: qty } : i));
  };

  const toggleWishlist = (id: number) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <AppContext.Provider value={{ 
      isLoggedIn, 
      setLoggedIn, 
      user, 
      setUser, 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQty, 
      cartCount, 
      wishlist, 
      toggleWishlist 
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);