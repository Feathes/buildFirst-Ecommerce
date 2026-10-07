import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { useAuth } from "../hooks/useAuth.js";
import "../styles/navbar.css";
import { useCart } from "../hooks/useCart.js";

export default function Navbar() {
  const { user, handleLogout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(null); // "admin" | "user" | null
  const navRef = useRef(null);
  const {count}=useCart()

  const isAdmin = user?.role === "admin";
  const initials = user?.name
    ?.split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // bahar click karne par menu band
  useEffect(() => {
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(null);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const toggle = (name) => setOpen((o) => (o === name ? null : name));

  const logout = async () => {
    setOpen(null);
    try {
      await handleLogout();   // context andar se setUser(null) kar deta hai
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      navigate("/login");
    }
  };

  const linkClass = ({ isActive }) => (isActive ? "nav-link nav-link--active" : "nav-link");

  return (
    <header className="navbar">
      <div className="container navbar__inner" ref={navRef}>
        <Logo />
        <input className="navbar__search" type="text" placeholder="Search products..." />

        <nav className="navbar__links">
          <NavLink to="/products" className={linkClass}>Products</NavLink>

          {user ? (
            <>
              <NavLink to="/cart" className={linkClass}>Cart ({count})</NavLink>

              {/* Admin menu */}
              {isAdmin && (
                <div className="dropdown">
                  <button
                    className={`nav-link dropdown__toggle ${open === "admin" ? "nav-link--active" : ""}`}
                    onClick={() => toggle("admin")}
                  >
                    Admin <span className="caret">▾</span>
                  </button>
                  {open === "admin" && (
                    <div className="dropdown__menu">
                      <Link to="/admin/users" onClick={() => setOpen(null)}>👥 All Users</Link>
                      <Link to="/admin/orders" onClick={() => setOpen(null)}>📦 All Orders</Link>
                      <Link to="/admin/createproduct" onClick={() => setOpen(null)}>➕ Create Product</Link>
                    </div>
                  )}
                </div>
              )}

              {/* User menu */}
              <div className="dropdown">
                <button className="avatar-btn" onClick={() => toggle("user")}>
                  <span className="avatar-btn__circle">{initials}</span>
                  <span className="avatar-btn__name">{user.name?.split(" ")[0]}</span>
                  <span className="caret">▾</span>
                </button>
                {open === "user" && (
                  <div className="dropdown__menu dropdown__menu--right">
                    <div className="dropdown__head">
                      <b>{user.name}</b>
                      <span>{user.email}</span>
                    </div>
                    <Link to="/profile" onClick={() => setOpen(null)}>👤 Profile</Link>
                    <Link to="/orders" onClick={() => setOpen(null)}>🧾 My Orders</Link>
                    <button className="dropdown__logout" onClick={logout}>🚪 Logout</button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <Link to="/login" className="btn-small">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}