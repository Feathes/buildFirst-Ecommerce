import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import BackButton from "../components/BackButton.jsx";
import "../styles/cart.css";

export default function Cart() {
  const { items, total, loading, error, handleUpdate, handleRemove } = useCart();

  const change = (id, qty) => handleUpdate(id, qty).catch(() => {});

  return (
    <section className="cart">
      <BackButton to="/products" label="Products" />
      <h1>Your Cart</h1>

      {error && <p className="cart__error">{error}</p>}

      {items.length === 0 ? (
        <div className="cart__empty">
          <p>Cart khali hai.</p>
          <Link to="/products" className="pbtn">Start Shopping</Link>
        </div>
      ) : (
        <div className="cart__layout">
          <div className="cart__items">
            {items.map(({ product, quantity }) => (
              <div className="cart__item" key={product._id}>
                <img src={product.imageUrl} alt={product.name} />
                <div className="cart__info">
                  <b>{product.name}</b>
                  <span>₹{product.price.toLocaleString("en-IN")}</span>
                </div>

                <div className="cart__qty">
                  <button disabled={loading} onClick={() => change(product._id, quantity - 1)}>−</button>
                  <span>{quantity}</span>
                  <button disabled={loading} onClick={() => change(product._id, quantity + 1)}>+</button>
                </div>

                <b className="cart__line">₹{(product.price * quantity).toLocaleString("en-IN")}</b>
                <button className="cart__remove" onClick={() => handleRemove(product._id)}>✕</button>
              </div>
            ))}
          </div>

          <aside className="cart__summary">
            <h2>Order Summary</h2>
            <div className="cart__row"><span>Subtotal</span><b>₹{total.toLocaleString("en-IN")}</b></div>
            <div className="cart__row"><span>Shipping</span><b>Free</b></div>
            <div className="cart__row cart__row--total"><span>Total</span><b>₹{total.toLocaleString("en-IN")}</b></div>
           <Link to={"/checkout"}> <button className="cart__checkout">Proceed to Checkout</button></Link>
          </aside>
        </div>
      )}
    </section>
  );
}