import { Link } from "react-router-dom";
import "../styles/global.css";

export default function BackButton({ to = "/", label = "Home" }) {
  return (
    <Link to={to} className="back-btn">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
      {label}
    </Link>
  );
}