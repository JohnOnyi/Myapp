'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './auth-context';
import { cartService } from '@/lib/firebase-services';

export interface CartItem {
  id: string;
  productId: string;
  businessId: string;
  name: string;
  image: string;
  price: number;
  discountedPrice?: number;
  quantity: number;
  maxStock: number;
  businessName: string;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  loading: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  saveCart: () => Promise<void>;
  getItemsByBusiness: (businessId: string) => CartItem[];
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Load cart from Firestore on mount and when user changes
  useEffect(() => {
    const loadCart = async () => {
      if (user) {
        try {
          setLoading(true);
          const cart = await cartService.getCart(user.uid);
          setItems(cart.items || []);
        } catch (error) {
          console.error('Failed to load cart:', error);
          // Fall back to empty cart
          setItems([]);
        } finally {
          setLoading(false);
        }
      } else {
        setItems([]);
        setLoading(false);
      }
    };

    loadCart();
  }, [user]);

  const addItem = (newItem: CartItem) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.productId === newItem.productId);

      if (existingItem) {
        return prevItems.map((item) =>
          item.productId === newItem.productId
            ? {
                ...item,
                quantity: Math.min(item.quantity + newItem.quantity, item.maxStock),
              }
            : item
        );
      }

      return [...prevItems, newItem];
    });
  };

  const removeItem = (productId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.productId !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.min(quantity, item.maxStock) }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const saveCart = async () => {
    if (user) {
      try {
        await cartService.updateCart(user.uid, items);
      } catch (error) {
        console.error('Failed to save cart:', error);
        throw error;
      }
    }
  };

  const getItemsByBusiness = (businessId: string): CartItem[] => {
    return items.filter((item) => item.businessId === businessId);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + (item.discountedPrice || item.price) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        loading,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        saveCart,
        getItemsByBusiness,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
