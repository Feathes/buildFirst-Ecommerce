import { Link } from "react-router-dom";
import "../styles/auth.css";
import { useAuth } from "../hooks/useAuth.js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const { handleLogin, loading,error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loginerror, setloginError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleLogin(email, password); 
    if(!success){
      setloginError(error || "user and psswrod is incoorecct")

    }

    if (success) {
      navigate("/"); 
        setloginError("")
      // Redirect to home page after successful login
    } 
  }



  return (


    <div className="auth">
      <form className="card" onSubmit={handleSubmit}>
        <h1>Welcome back</h1>
        <p className="sub">Log in to your Shopnest account.</p>

        <input className="input" type="email" name="email" onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input className="input" type="password" name="password" onChange={(e) => setPassword(e.target.value)} placeholder="Password" />

        {error && <p className="error">{error}</p>}

        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Log in"}
        </button>

        <p className="switch">New here? <Link to="/register">Create account</Link></p>
      </form>
    </div>
  );
}