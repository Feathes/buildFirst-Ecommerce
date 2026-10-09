import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import { createPaymentOrder, createOrder } from "../services/order.api.js";
import BackButton from "../components/BackButton.jsx";
import "../styles/checkout.css";

// backend ke calcTotal jaisa hi rule (sirf dikhane ke liye)
const FREE_SHIPPING_ABOVE = 999;
const SHIPPING_FEE = 50;

const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });

export default function Checkout() {
  const { items, total: subtotal, refresh,clear } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: "", street: "", city: "", state: "", country: "India", postalCode: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const onChange = (e) => setAddress((a) => ({ ...a, [e.target.name]: e.target.value }));

  const onPay = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const ok = await loadRazorpay();
      if (!ok) throw new Error("Razorpay load nahi hua, internet check karo");

      // 1. backend se Razorpay order (total backend nikalta hai)
      const { order, key } = await createPaymentOrder();

      // 2. Razorpay popup
      const rzp = new window.Razorpay({
        key,
        amount: order.amount,
        currency: order.currency,
        order_id: order.id,
        name: "Shopnest",
        description: "Order payment",
        prefill: { name: address.fullName },
        theme: { color: "#8b5cf6" },

        // 3. payment hone ke baad
        handler: async (response) => {
          try {
            await createOrder({
              address,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            await clear()
            await refresh();          // cart ab khali hai
            navigate("/orders");
          } catch (err) {
            console.log()
            setError(err.message || "Payment hua, par order nahi bana. Support se sampark karo.");
          } finally {
            setLoading(false);
          }
        },

        modal: { ondismiss: () => setLoading(false) },   // popup band kiya
      });

      rzp.on("payment.failed", (r) => {
        setError(r.error?.description || "Payment fail ho gaya");
        setLoading(false);
      });

      rzp.open();
    } catch (err) {
      setError(err.message || "Something went wrong");
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <section className="co">
        <p className="co__empty">Cart khali hai.</p>
        <Link to="/products" className="pbtn">Start Shopping</Link>
      </section>
    );
  }

  return (
    <section className="co">
      <BackButton to="/cart" label="Cart" />
      <h1>Checkout</h1>

      <form className="co__layout" onSubmit={onPay}>
        <div className="co__card">
          <h2>Delivery address</h2>
          <input name="fullName" placeholder="Full name" value={address.fullName} onChange={onChange} required />
          <input name="street" placeholder="Street / House no." value={address.street} onChange={onChange} required />
          <div className="co__row">
            <input name="city" placeholder="City" value={address.city} onChange={onChange} required />
            <input name="state" placeholder="State" value={address.state} onChange={onChange} required />
          </div>
          <div className="co__row">
            <input name="country" placeholder="Country" value={address.country} onChange={onChange} required />
            <input name="postalCode" placeholder="Pincode" value={address.postalCode} onChange={onChange} required />
          </div>
        </div>

        <aside className="co__card co__summary">
          <h2>Order summary</h2>

          {items.map(({ product, quantity }) => (
            <div className="co__item" key={product._id}>
              <span>{product.name} × {quantity}</span>
              <b>₹{(product.price * quantity).toLocaleString("en-IN")}</b>
            </div>
          ))}

          <div className="co__line"><span>Subtotal</span><b>₹{subtotal.toLocaleString("en-IN")}</b></div>
          <div className="co__line">
            <span>Shipping</span>
            <b>{shipping === 0 ? "Free" : `₹${shipping}`}</b>
          </div>
          {shipping > 0 && (
            <p className="co__hint">
              ₹{(FREE_SHIPPING_ABOVE - subtotal).toLocaleString("en-IN")} aur ka order karo, shipping free ho jayegi.
            </p>
          )}
          <div className="co__line co__line--total"><span>Total</span><b>₹{total.toLocaleString("en-IN")}</b></div>

          {error && <p className="co__error">{error}</p>}

          <button className="co__pay" type="submit" disabled={loading}>
            {loading ? "Processing..." : `Pay ₹${total.toLocaleString("en-IN")}`}
          </button>
        </aside>
      </form>
    </section>
  );
}