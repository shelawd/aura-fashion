"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type CartItem = {
  id: string | number;
  name: string;
  variant: string;
  price: number;
  quantity: number;
  stockStatus: string;
  image: string;
};

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  updateQuantity: (id: string | number, action: "increase" | "decrease") => void;
  removeItem: (id: string | number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("elevate-cart");
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
    setIsInitialized(true);
  }, []);

  // Save to local storage when cart changes
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("elevate-cart", JSON.stringify(cartItems));
    }
  }, [cartItems, isInitialized]);

  const addToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      // Check if item with same ID and variant exists
      const existingItemIndex = prev.findIndex(
        (item) => item.id === newItem.id && item.variant === newItem.variant
      );

      if (existingItemIndex > -1) {
        // Increment quantity
        const updatedCart = [...prev];
        updatedCart[existingItemIndex].quantity += newItem.quantity;
        return updatedCart;
      }
      
      // Add new item
      return [...prev, newItem];
    });
  };

  const updateQuantity = (id: string | number, action: "increase" | "decrease") => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          if (action === "increase") return { ...item, quantity: item.quantity + 1 };
          if (action === "decrease" && item.quantity > 1) return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      })
    );
  };

  const removeItem = (id: string | number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
