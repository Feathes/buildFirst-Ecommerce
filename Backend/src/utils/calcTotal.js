export const FREE_SHIPPING_ABOVE = 999;
export const SHIPPING_FEE = 50;

export const calcTotal = (cartItems) => {
  const subtotal = cartItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
};