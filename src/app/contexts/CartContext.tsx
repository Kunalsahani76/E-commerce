import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { AddToCartInput, CartItem } from '../types/commerce';
import { getCart, saveCart } from '../services/commerceApi';
import { useAuth } from './AuthContext';

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
  addToCart: (product: AddToCartInput) => Promise<boolean>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user, setIsAuthDialogOpen } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    if (!user) {
      setItems([]);
      return;
    }

    getCart(user.id).then((cartItems) => {
      if (!cancelled) {
        setItems(cartItems);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [user]);

  const persist = async (nextItems: CartItem[]) => {
    if (!user) {
      return;
    }
    setItems(nextItems);
    await saveCart(user.id, nextItems);
  };

  const addToCart = async (product: AddToCartInput) => {
    if (!user) {
      setIsAuthDialogOpen(true);
      return false;
    }

    const existingItem = items.find((item) => item.id === product.id);
    const nextItems = existingItem
      ? items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      : [...items, { ...product, quantity: 1 }];

    await persist(nextItems);
    return true;
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (!user) {
      return;
    }
    if (quantity <= 0) {
      await removeFromCart(itemId);
      return;
    }
    const nextItems = items.map((item) => (item.id === itemId ? { ...item, quantity } : item));
    await persist(nextItems);
  };

  const removeFromCart = async (itemId: string) => {
    if (!user) {
      return;
    }
    const nextItems = items.filter((item) => item.id !== itemId);
    await persist(nextItems);
  };

  const clearCart = async () => {
    if (!user) {
      return;
    }
    await persist([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      totalAmount,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [items, totalItems, totalAmount, user],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}
