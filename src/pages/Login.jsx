import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { useState } from "react";
import style from "./Login.module.css";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });
      const token = response.data.token;
      login(token);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  return (
    <div className={style.page}>
      <div className={style.brandBlock}>
        <h1 className={style.brand}>
          <span className={style.brandAccent}>Finance</span> Management
        </h1>
        <p className={style.tagline}>
          Track accounts and spending in one place.
        </p>
      </div>
      <div className={style.card}>
        <h1 className={style.title}>Log in</h1>
        {error && <p className={style.error}>{error}</p>}
        <form onSubmit={handleSubmit} className={style.form}>
          <div className={style.field}>
            <label htmlFor="email" className={style.label}>
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              className={style.input}
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>
          <div className={style.field}>
            <label htmlFor="password" className={style.label}>
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              className={style.input}
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
            />
          </div>
          <button type="submit" className={style.submitBtn}>
            Log in
          </button>
        </form>
        <div className={style.footer}>
          <Link to="/register" className={style.link}>
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
