import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const { data } = await api.post("/auth/login", { email, password });

      // data: { token, user }
      login(data);

      // ✅ Admin direct dashboard
      if (data.user?.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      setMsg(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card shadow">
        <h3 className="mb-3">Login</h3>

        {msg && <div className="alert alert-warning py-2">{msg}</div>}

        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-warning w-100">Login</button>
        </form>

        <p className="mt-3 mb-0">
          New user?{" "}
          <Link to="/register" className="text-warning">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
