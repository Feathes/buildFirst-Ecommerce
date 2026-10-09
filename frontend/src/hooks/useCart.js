import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import { addToCart, updateCartItem, removeFromCart,getCart } from "../services/cart.api.js";

export const useCart = () => {
  const { cart, setCart, loading, setLoading, error, setError } = useContext(CartContext);

  const run = async (fn) => {
    setLoading(true);
    setError("");
    try {
      const data = await fn();
      setCart(data);
      return data;
    } catch (err) {
      setError(err.message || "Something went wrong");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = (productId, qty = 1) => run(() => addToCart(productId, qty));
  const handleUpdate = (productId, qty) => run(() => updateCartItem(productId, qty));
  const handleRemove = (productId) => run(() => removeFromCart(productId));

    const refresh = () => run(() => getCart());     // server se cart dobara lao


  const items = cart?.items || [];
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const total = items.reduce((sum, i) => sum + i.quantity * (i.product?.price || 0), 0);

  return { items, count, total, loading, error, handleAdd, handleUpdate, handleRemove,refresh };
};