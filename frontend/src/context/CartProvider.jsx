import { useEffect, useMemo, useState } from 'react';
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
  const [items, setItems] = useState(readStoredCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignora fallos de cuota o modo privado del navegador
    }
  }, [items]);

  // La cantidad es opcional para que la tarjeta agregue de a una y el detalle varias
  const addItem = (product, quantity = 1) => {
    if (!product || typeof product.id !== 'string' || !product.id.trim()) return;
    const stock = Number(product.stock);
    if (!Number.isInteger(stock) || stock < 1) return;
    if (!Number.isInteger(quantity) || quantity < 1) return;

    const productId = product.id.trim();

    setItems((current) => {
      const existing = current.find((item) => item.productId === productId);
      if (existing) {
        return current.map((item) =>
          item.productId === productId
            ? { ...item, stock, quantity: Math.min(item.quantity + quantity, stock) }
            : item
        );
      }

      return [
        ...current,
        {
          productId,
          name: product.name,
          price: Number(product.price),
          imageUrl: typeof product.imageUrl === 'string' ? product.imageUrl : '',
          stock,
          quantity: Math.min(quantity, stock),
        },
      ];
    });
  };

  const removeItem = (productId) => {
    setItems((current) => current.filter((item) => item.productId !== productId));
  };

  const clearCart = () => setItems([]);

  const updateQuantity = (productId, quantity) => {
    if (!Number.isInteger(quantity)) return;

    setItems((current) =>
      current.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.min(Math.max(quantity, 1), item.stock) }
          : item
      )
    );
  };

  const total = useMemo(() => {
    const cents = items.reduce(
      (sum, item) => sum + Math.round(item.price * 100) * item.quantity,
      0
    );
    return cents / 100;
  }, [items]);

  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  return (
    <CartContext.Provider
      value={{ items, addItem, updateQuantity, removeItem, clearCart, total, itemCount }}
    >
      {children}
    </CartContext.Provider>
  );
};
