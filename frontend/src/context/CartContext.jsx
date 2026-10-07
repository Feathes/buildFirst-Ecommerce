import { createContext, useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { getCart } from "../services/cart.api.js";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // user login ho to cart lao, logout ho to khali karo
  useEffect(() => {
    if (!user) {
      setCart({ items: [] });
      return;
    }
    getCart().then(setCart).catch(() => {});
  }, [user]);

  return (
    <CartContext.Provider value={{ cart, setCart, loading, setLoading, error, setError }}>
      {children}
    </CartContext.Provider>
  );
};