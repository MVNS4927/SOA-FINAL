import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const CART_KEY = "marketgrid_cart";
const CartContext = createContext(null);

function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// The cart lives only in the browser. Prices are kept for display;
// the backend recalculates the real prices when the order is created.
export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable: cart still works for this session */
    }
  }, [items]);

  // Returns the number of units actually added (0 when the stock limit is reached).
  const addItem = useCallback(
    (product, quantity = 1) => {
      const stock = Number.isFinite(Number(product.stock)) ? Number(product.stock) : Infinity;
      const existing = items.find((item) => item.productId === product.id);
      const currentQty = existing ? existing.quantity : 0;
      const nextQty = Math.min(currentQty + quantity, stock);
      const added = nextQty - currentQty;
      if (added <= 0) return 0;

      setItems((prev) => {
        const found = prev.find((item) => item.productId === product.id);
        if (found) {
          return prev.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: nextQty, stock: product.stock, price: product.price }
              : item
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrl || "",
            stock: product.stock,
            quantity: nextQty,
          },
        ];
      });
      return added;
    },
    [items]
  );

  const increaseQuantity = useCallback((productId) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.productId !== productId) return item;
        const max = Number.isFinite(Number(item.stock)) ? Number(item.stock) : Infinity;
        return { ...item, quantity: Math.min(item.quantity + 1, max) };
      })
    );
  }, []);

  const decreaseQuantity = useCallback((productId) => {
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.max(item.quantity - 1, 1) } : item
      )
    );
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    return {
      items,
      itemCount,
      subtotal,
      total: subtotal,
      addItem,
      increaseQuantity,
      decreaseQuantity,
      removeItem,
      clearCart,
    };
  }, [items, addItem, increaseQuantity, decreaseQuantity, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
