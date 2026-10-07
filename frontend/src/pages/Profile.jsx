import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { getMyOrders } from "../services/order.api.js";
import BackButton from "../components/BackButton.jsx";
import "../styles/profile.css";

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export default function Profile() {
  const { user, authLoading, handleLogout } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState("overview");
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");

  // user mil jaye tab orders lao
  useEffect(() => {
    if (!user) return;

    const fetchOrders = async () => {
      try {
        const data = await getMyOrders();
        setOrders(data.orders || []);
      } catch (err) {
        setOrdersError(err.message || "Orders load nahi hue");
      } finally {
        setOrdersLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  const onLogout = async () => {
    try {
      await handleLogout();
    } finally {
      navigate("/login");
    }
  };

  if (authLoading) return <p className="profile__status">Loading...</p>;
  if (!user) return null;

  const initials = user.name
    ?.split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const joined = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" })
    : "—";

  // cancelled orders ko kharche mein mat gino
  const totalSpent = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <section className="profile">
      <div className="profile__topbar">
        <BackButton />
      </div>

      {/* Header card */}
      <div className="profile__card">
        <div className="profile__avatar">{initials}</div>
        <div className="profile__info">
          <h1>{user.name}</h1>
          <p className="profile__email">{user.email}</p>
          <div className="profile__badges">
            <span className={`pbadge pbadge--${user.role === "admin" ? "admin" : "user"}`}>
              {user.role || "user"}
            </span>
            <span className={`pbadge pbadge--${user.verified ? "yes" : "no"}`}>
              {user.verified ? "Verified" : "Not verified"}
            </span>
          </div>
        </div>
        <div className="profile__actions">
          {user.role === "admin" && (
            <Link to="/admin/orders" className="pbtn">Admin Panel</Link>
          )}
          <button className="pbtn pbtn--danger" onClick={onLogout}>Logout</button>
        </div>
      </div>

      {/* Stats */}
      <div className="profile__stats">
        <div className="stat">
          <span className="stat__value">{ordersLoading ? "…" : orders.length}</span>
          <span className="stat__label">Total Orders</span>
        </div>
        <div className="stat">
          <span className="stat__value">
            {ordersLoading ? "…" : `₹${totalSpent.toLocaleString("en-IN")}`}
          </span>
          <span className="stat__label">Total Spent</span>
        </div>
        <div className="stat">
          <span className="stat__value">{joined}</span>
          <span className="stat__label">Member Since</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="profile__tabs">
        {[
          ["overview", "Overview"],
          ["orders", "My Orders"],
          ["account", "Account"],
        ].map(([key, label]) => (
          <button
            key={key}
            className={`ptab ${tab === key ? "ptab--active" : ""}`}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="profile__panel">
        {tab === "overview" && (
          <div className="overview">
            <h2>Recent Orders</h2>
            {ordersLoading && <p className="profile__muted">Loading orders...</p>}
            {ordersError && <p className="profile__error">{ordersError}</p>}

            {!ordersLoading && !ordersError && orders.length === 0 && <EmptyOrders />}

            {orders.slice(0, 2).map((o) => <OrderRow key={o._id} order={o} />)}

            {orders.length > 2 && (
              <button className="plink" onClick={() => setTab("orders")}>
                View all orders →
              </button>
            )}
          </div>
        )}

        {tab === "orders" && (
          <div className="orders">
            <h2>All Orders</h2>
            {ordersLoading && <p className="profile__muted">Loading orders...</p>}
            {ordersError && <p className="profile__error">{ordersError}</p>}

            {!ordersLoading && !ordersError && orders.length === 0 && <EmptyOrders />}

            {orders.map((o) => <OrderRow key={o._id} order={o} />)}

            {orders.length > 0 && (
              <Link to="/orders" className="plink">Full details dekho →</Link>
            )}
          </div>
        )}

        {tab === "account" && (
          <div className="account">
            <h2>Account Details</h2>
            <div className="account__row"><span>Full name</span><b>{user.name}</b></div>
            <div className="account__row"><span>Email</span><b>{user.email}</b></div>
            <div className="account__row"><span>Role</span><b>{user.role || "user"}</b></div>
            <div className="account__row"><span>Member since</span><b>{joined}</b></div>
          </div>
        )}
      </div>
    </section>
  );
}

function OrderRow({ order }) {
  const count = order.items.reduce((n, i) => n + i.quantity, 0);

  return (
    <div className="order">
      <div className="order__main">
        <b>#{order._id.slice(-8).toUpperCase()}</b>
        <span className="order__meta">
          {fmtDate(order.createdAt)} · {count} item{count > 1 ? "s" : ""}
        </span>
      </div>
      <span className={`status status--${order.status}`}>{order.status}</span>
      <b className="order__total">₹{order.totalAmount.toLocaleString("en-IN")}</b>
    </div>
  );
}

function EmptyOrders() {
  return (
    <div className="empty">
      <p>Abhi tak koi order nahi hai.</p>
      <Link to="/products" className="pbtn">Start Shopping</Link>
    </div>
  );
}