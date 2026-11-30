
import { Link, useNavigate } from "react-router";
import { useState } from "react";

import {
  Sprout,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "buyer"
  });

  const [error, setError] = useState("");

  const dashboards = {
    farmer: "/farmer-dashboard",
    buyer: "/buyer-dashboard",
    transporter: "/transporter-dashboard",
    admin: "/admin-dashboard"
  };

  function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (!form.email.trim() || !form.password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    // Demo navigation only.
    // Real authentication will be connected to Supabase later.

    navigate(dashboards[form.role]);
  }

  return (
    <section className="auth-section">

      <form className="auth-card" onSubmit={handleSubmit}>

        {/* LOGO */}
        <Link to="/" className="auth-logo">
          <Sprout size={32} />
          <span>IsokoLink <b>Rwanda</b></span>
        </Link>

        <span className="auth-label">
          WELCOME BACK
        </span>

        <h2>Login to IsokoLink</h2>

        <p className="auth-description">
          Access your agricultural marketplace account.
        </p>

        {/* EMAIL */}
        <label htmlFor="email">
          Email Address
        </label>

        <div className="input-wrapper">
          <Mail size={19} />

          <input
            id="email"
            type="email"
            required
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
        </div>

        {/* PASSWORD */}
        <label htmlFor="password">
          Password
        </label>

        <div className="input-wrapper">
          <Lock size={19} />

          <input
            id="password"
            type={showPassword ? "text" : "password"}
            required
            placeholder="Enter your password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>

        {/* ROLE */}
        <label htmlFor="role">
          Select Your Role
        </label>

        <div className="input-wrapper">
          <User size={19} />

          <select
            id="role"
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
          >
            <option value="buyer">Buyer</option>
            <option value="farmer">Farmer</option>
            <option value="transporter">Transporter</option>
            <option value="admin">Admin (demo only)</option>
          </select>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <p className="auth-error">
            {error}
          </p>
        )}

        {/* LOGIN BUTTON */}
        <button
          type="submit"
          className="primary-button full-button"
        >
          Login to Account
        </button>

        {/* REGISTER LINK */}
        <p className="auth-bottom">
          Don't have an account?{" "}
          <Link to="/register">
            Register here
          </Link>
        </p>

        <small className="demo-note">
          Demo navigation only. Real account authentication
          will be connected to Supabase later.
        </small>

      </form>

    </section>
  );
}

export default Login;
