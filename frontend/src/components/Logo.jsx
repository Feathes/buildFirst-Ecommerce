import { Link } from "react-router-dom";
import "../styles/home.css";
export default function Logo() {
  return (
    <Link to="/" className="logo">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#8b9bff" />
        <path d="M10 13h12l-1 11H11L10 13z" stroke="#0d1017" strokeWidth="2" strokeLinejoin="round" />
        <path d="M13 13v-1a3 3 0 016 0v1" stroke="#0d1017" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span>Build<em>first</em></span>
    </Link>
  );
}
