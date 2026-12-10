import { useEffect, useState } from 'react';
import { CartContext } from './cartContext';

const STORAGE_KEY = 'cart';

const sanitizeStoredItem = (item) => {
  if (!item || typeof item !== 'object') return null;

  const productId = typeof item.productId === 'string' ? item.productId.trim() : '';
  const name = typeof item.name === 'string' ? item.name.trim() : '';
  const price = Number(item.price);
  const stock = Number(item.stock);
  const quantity = Number(item.quantity);
  const imageUrl = typeof item.imageUrl === 'string' ? item.imageUrl : '';

  if (
    !productId ||
    !name ||
    !Number.isFinite(price) ||
    price < 0 ||
    !Number.isInteger(stock) ||
    stock < 1
  ) {
    return null;
  }

  const safeQuantity = Number.isInteger(quantity) ? Math.min(Math.max(quantity, 1), stock) : 1;

  return {
    productId,
    name,
    price,
    stock,
    imageUrl,
    quantity: safeQuantity,
  };
};

const readStoredCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(sanitizeStoredItem).filter(Boolean);
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items] = useState(readStoredCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignora fallos de cuota o modo privado del navegador
    }
  }, [items]);

  return <CartContext.Provider value={{ items }}>{children}</CartContext.Provider>;
};
