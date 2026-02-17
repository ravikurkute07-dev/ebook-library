import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await api.post("/auth/register", { name, email, password });
      navigate("/login");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card shadow">
        <h3 className="mb-3">Create Account</h3>

        {msg && <div className="alert alert-warning py-2">{msg}</div>}

        <form onSubmit={handleSubmit}>
          <input className="form-control mb-3" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
          <input className="form-control mb-3" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <input type="password" className="form-control mb-3" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          <button className="btn btn-warning w-100">Register</button>
        </form>

        <p className="mt-3 mb-0">
          Already have account? <Link to="/login" className="text-warning">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
