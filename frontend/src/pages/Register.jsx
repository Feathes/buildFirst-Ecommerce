import { Link } from "react-router-dom";
import "../styles/auth.css";
import { useAuth } from "../hooks/useAuth.js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();


const { handleRegister,loading,error } = useAuth();

const handleSubmit = async (e) => {
  e.preventDefault();
  const success = await handleRegister(name, email, password);
  if (success) {
    navigate("/verify-otp", { state: { email } });
  }
};


  return (
    <div className="auth">
      <form className="card" onSubmit={handleSubmit}>
        <h1>Create account</h1>
        <p className="sub">Join Shopnest in a few seconds.</p>

        <input className="input" type="text" name="name" onChange={(e)=>{setName(e.target.value)}} placeholder="Full name" />
        <input className="input" type="email" name="email" onChange={(e)=>{setEmail(e.target.value)}} placeholder="Email" />
        <input className="input" type="password" name="password" onChange={(e)=>{setPassword(e.target.value)}} placeholder="Password" />

        {error && <p className="error">{error}</p>}

        <button className="btn" type="submit" disabled={loading} >
          {loading ? "Registering..." : "Register"}
        </button>

        <p className="switch">Already have an account? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}