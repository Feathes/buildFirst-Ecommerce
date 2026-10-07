import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyOrders } from "../services/order.api.js";
import BackButton from "../components/BackButton.jsx";
import "../styles/orders.css";

const STEPS = ["pending", "shipped", "delivered"];

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getMyOrders();
        setOrders(data.orders || []);
      } catch (err) {
        setError(err.message || "Orders load nahi hue");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <p className="ord__status">Loading...</p>;

  return (
    <section className="ord">
      <BackButton to="/" label="Home" />
      <h1>My Orders</h1>

      {error && <p className="ord__error">{error}</p>}

      {!error && orders.length === 0 && (
        <div className="ord__empty">
          <p>Abhi tak koi order nahi hai.</p>
          <Link to="/products" className="pbtn">Start Shopping</Link>
        </div>
      )}

      {orders.map((o) => {
        const open = openId === o._id;
        const step = STEPS.indexOf(o.status);

        return (
          <div className="ord__card" key={o._id}>
            <button className="ord__head" onClick={() => setOpenId(open ? null : o._id)}>
              <div className="ord__id">
                <b>#{o._id.slice(-8).toUpperCase()}</b>
                <span>{fmtDate(o.createdAt)} · {o.items.length} item{o.items.length > 1 ? "s" : ""}</span>
              </div>
              <span className={`ostatus ostatus--${o.status}`}>{o.status}</span>
              <b className="ord__total">₹{o.totalAmount.toLocaleString("en-IN")}</b>
              <span className="ord__caret">{open ? "▴" : "▾"}</span>
            </button>

            {/* images ki chhoti strip */}
            {!open && (
              <div className="ord__thumbs">
                {o.items.slice(0, 4).map((i, idx) => (
                  <img key={idx} src={i.imageUrl} alt={i.name} />
                ))}
              </div>
            )}

            {open && (
              <div className="ord__body">
                {o.status !== "cancelled" && (
                  <div className="ord__track">
                    {STEPS.map((s, idx) => (
                      <div key={s} className={`ord__step ${idx <= step ? "ord__step--done" : ""}`}>
                        <span className="ord__dot" />
                        <small>{s}</small>
                      </div>
                    ))}
                  </div>
                )}

                <div className="ord__items">
                  {o.items.map((i, idx) => (
                    <div className="ord__item" key={idx}>
                      <img src={i.imageUrl} alt={i.name} />
                      <div>
                        <b>{i.name}</b>
                        <span>₹{i.price.toLocaleString("en-IN")} × {i.quantity}</span>
                      </div>
                      <b>₹{(i.price * i.quantity).toLocaleString("en-IN")}</b>
                    </div>
                  ))}
                </div>

                <div className="ord__split">
                  <div>
                    <h4>Delivery address</h4>
                    <p>
                      {o.address.fullName}<br />
                      {o.address.street}<br />
                      {o.address.city}, {o.address.state} {o.address.postalCode}<br />
                      {o.address.country}
                    </p>
                  </div>
                  <div className="ord__sum">
                    <div><span>Subtotal</span><b>₹{(o.subtotal ?? o.totalAmount).toLocaleString("en-IN")}</b></div>
                    <div><span>Shipping</span><b>{o.shipping ? `₹${o.shipping}` : "Free"}</b></div>
                    <div className="ord__sum-total"><span>Total</span><b>₹{o.totalAmount.toLocaleString("en-IN")}</b></div>
                    <small>Payment ID: {o.paymentId}</small>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}