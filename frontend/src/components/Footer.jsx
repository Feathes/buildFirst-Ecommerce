import { Link } from "react-router-dom";
import Logo from "./Logo";
import "../styles/home.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Logo />
          <p>Your one-stop shop for everything.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/products">All products</Link>
          <Link to="/cart">Cart</Link>
        </div>
        <div>
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
        <div>
          <h4>Help</h4>
          <Link to="/contact">Contact us</Link>
          <Link to="/faq">FAQ</Link>
        </div>
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} Shopnest. All rights reserved.</p>
    </footer>
  );
}
