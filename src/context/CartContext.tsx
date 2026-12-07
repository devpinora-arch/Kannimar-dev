import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { CartService, type CartResponse } from '../services/cartService';
import { useAuth } from './AuthContext';

export interface CartContextType {
  cart: CartResponse | null;
  loading: boolean;
  isLoading: boolean;
  totalQuantity: number;
  itemCount: number;
  subtotal: number;
  // Add item functions
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  addItem: (productId: string, quantity?: number) => Promise<void>;
  // Update quantity functions (supports either cartItemId or productId)
  updateQuantity: (itemIdOrProductId: string, quantity: number) => Promise<void>;
  updateItemQuantity: (itemIdOrProductId: string, quantity: number) => Promise<void>;
  // Remove functions (supports either cartItemId or productId)
  removeFromCart: (itemIdOrProductId: string) => Promise<void>;
  removeItem: (itemIdOrProductId: string) => Promise<void>;
  // Management functions
  refreshCart: () => Promise<void>;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isCustomer } = useAuth();
  const [cart, setCart] = useState<CartResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated || !isCustomer) {
      setCart(null);
      return;
    }
    setLoading(true);
    try {
      const data = await CartService.getCart();
      setCart(data);
    } catch {
      setCart(null);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, isCustomer]);

  useEffect(() => {
    if (isAuthenticated && isCustomer) {
      refreshCart();
    } else {
      setCart(null);
    }
  }, [isAuthenticated, isCustomer, refreshCart]);

  // Helper to resolve an ID that could be either a cart_item.id or a product_id
  const resolveCartItemId = useCallback((idOrProductId: string, currentCart: CartResponse | null): string => {
    if (!currentCart?.items || currentCart.items.length === 0) return idOrProductId;
    // Check if it directly matches a cart item id
    const matchById = currentCart.items.find((i) => i.id === idOrProductId);
    if (matchById) return matchById.id;
    // Check if it matches a productId
    const matchByProduct = currentCart.items.find((i) => i.productId === idOrProductId);
    if (matchByProduct) return matchByProduct.id;
    return idOrProductId;
  }, []);

  const addToCart = useCallback(async (productId: string, quantity = 1) => {
    setLoading(true);
    try {
      const updated = await CartService.addItem(productId, quantity);
      setCart(updated);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateQuantity = useCallback(async (itemIdOrProductId: string, quantity: number) => {
    setLoading(true);
    try {
      const targetId = resolveCartItemId(itemIdOrProductId, cart);
      const updated = await CartService.updateItemQuantity(targetId, quantity);
      setCart(updated);
    } finally {
      setLoading(false);
    }
  }, [cart, resolveCartItemId]);

  const removeFromCart = useCallback(async (itemIdOrProductId: string) => {
    setLoading(true);
    try {
      const targetId = resolveCartItemId(itemIdOrProductId, cart);
      const updated = await CartService.removeItem(targetId);
      setCart(updated);
    } finally {
      setLoading(false);
    }
  }, [cart, resolveCartItemId]);

  const clearCart = useCallback(() => {
    setCart(null);
  }, []);

  const totalQuantity = cart?.totalQuantity ?? cart?.itemCount ?? 0;
  const subtotal = cart?.subtotal ?? 0;

  const value = useMemo<CartContextType>(() => ({
    cart,
    loading,
    isLoading: loading,
    totalQuantity,
    itemCount: totalQuantity,
    subtotal,
    addToCart,
    addItem: addToCart,
    updateQuantity,
    updateItemQuantity: updateQuantity,
    removeFromCart,
    removeItem: removeFromCart,
    refreshCart,
    clearCart,
  }), [cart, loading, totalQuantity, subtotal, addToCart, updateQuantity, removeFromCart, refreshCart, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
