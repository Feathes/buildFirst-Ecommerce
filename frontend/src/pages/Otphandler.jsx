import "../styles/auth.css";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

export default function Otphandler() {
  const location = useLocation();
  const email = location.state?.email || "";
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const { handleOtp, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
  setError("");
  try {
    await handleOtp(email, otp);
    navigate("/");                       // sirf success par chalega
  } catch (err) {
    setError(err.message || "Something went wrong");   // form mein dikhega
  }
  };

  return (
    <div className="auth">
      <form onSubmit={handleSubmit} className="card">
        <h1>Verify your email</h1>
        <p className="sub">
          Humne <b>{email}</b> par OTP bheja hai
        </p>

        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
          placeholder="Enter 6 digit OTP"
          className="input otp-input"
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading || otp.length !== 6} className="btn">
          {loading ? "Verifying..." : "Verify"}
        </button>
      </form>
    </div>
  );
}