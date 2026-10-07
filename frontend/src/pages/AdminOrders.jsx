import { useEffect, useState } from "react";
import { getAllOrders, updateOrderStatus } from "../services/order.api.js";
import BackButton from "../components/BackButton.jsx";
import "../styles/orders.css";

const STATUSES = ["pending", "shipped", "delivered", "cancelled"];

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [savingId, setSavingId] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getAllOrders();
        setOrders(data.orders || []);
      } catch (err) {
        setError(err.message || "Orders load nahi hue");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const onStatusChange = async (id, status) => {
    setSavingId(id);
    setError("");
    try {
      const data = await updateOrderStatus(id, status);
      setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status: data.order.status } : o)));
    } catch (err) {
      setError(err.message || "Status update nahi hua");
    } finally {
      setSavingId(null);
    }
  };

  const shown = filter === "all" ? orders : orders.filter((o) => o.status === filter);
  const revenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  if (loading) return <p className="ord__status">Loading...</p>;

  return (
    <section className="ord ord--wide">
      <BackButton to="/" label="Home" />

      <div className="ord__topline">
        <h1>All Orders</h1>
        <div className="ord__stats">
          <span>{orders.length} orders</span>
          <span>₹{revenue.toLocaleString("en-IN")} revenue</span>
        </div>
      </div>

      <div className="ord__filters">
        {["all", ...STATUSES].map((s) => (
          <button
            key={s}
            className={`ord__filter ${filter === s ? "ord__filter--active" : ""}`}
            onClick={() => setFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>

      {error && <p className="ord__error">{error}</p>}

      <div className="ord__table-wrap">
        <table className="ord__table">
          <thead>
            <tr>
              <th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Date</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((o) => (
              <tr key={o._id}>
                <td data-label="Order"><b>#{o._id.slice(-8).toUpperCase()}</b></td>
                <td data-label="Customer">
                  {o.user?.name || "Deleted user"}
                  <br /><small>{o.user?.email}</small>
                </td>
                <td data-label="Items">
                  {o.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}
                </td>
                <td data-label="Total">₹{o.totalAmount.toLocaleString("en-IN")}</td>
                <td data-label="Date">{fmtDate(o.createdAt)}</td>
                <td data-label="Status">
                  <select
                    className={`ostatus-select ostatus--${o.status}`}
                    value={o.status}
                    disabled={savingId === o._id}
                    onChange={(e) => onStatusChange(o._id, e.target.value)}
                  >
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {shown.length === 0 && <p className="ord__status">Koi order nahi mila.</p>}
    </section>
  );
}