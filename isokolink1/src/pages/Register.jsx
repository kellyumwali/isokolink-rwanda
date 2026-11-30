
import { Link, useNavigate } from "react-router";
import { useState } from "react";

import {
  Sprout,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  MapPin
} from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    age: "",
    password: "",
    confirmPassword: "",
    role: "farmer",
    otherRole: "",
    marketStatus: "Active"
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (Number(form.age) < 18 || Number(form.age) > 100) {
      setError("Please enter a valid age.");
      return;
    }

    if (form.role === "others" && !form.otherRole.trim()) {
      setError("Please specify your role.");
      return;
    }

    // Registration demo only.
    // Supabase authentication will be connected later.

    navigate("/login");
  }

  return (
    <section className="auth-section register-section">

      <form className="auth-card register-card" onSubmit={handleSubmit}>

        {/* LOGO */}
        <Link to="/" className="auth-logo">
          <Sprout size={32} />
          <span>IsokoLink <b>Rwanda</b></span>
        </Link>

        <span className="auth-label">
          JOIN OUR COMMUNITY
        </span>

        <h2>Create Your Account</h2>

        <p className="auth-description">
          Join farmers, buyers and transporters across Rwanda.
        </p>

        {/* FIRST AND LAST NAME */}
        <div className="register-grid">

          <div>
            <label htmlFor="firstName">First Name</label>

            <div className="input-wrapper">
              <User size={18} />

              <input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="First name"
                value={form.firstName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="lastName">Last Name</label>

            <div className="input-wrapper">
              <User size={18} />

              <input
                id="lastName"
                name="lastName"
                type="text"
                placeholder="Last name"
                value={form.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

        </div>

        {/* PHONE */}
        <label htmlFor="phone">Phone Number</label>

        <div className="input-wrapper">
          <Phone size={18} />

          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+250 7XX XXX XXX"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </div>

        {/* EMAIL */}
        <label htmlFor="email">
          Email Address (Optional)
        </label>

        <div className="input-wrapper">
          <Mail size={18} />

          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        {/* AGE */}
        <label htmlFor="age">Age</label>

        <div className="input-wrapper">
          <User size={18} />

          <input
            id="age"
            name="age"
            type="number"
            min="18"
            max="100"
            placeholder="Enter your age"
            value={form.age}
            onChange={handleChange}
            required
          />
        </div>

        {/* ROLE */}
        <label htmlFor="role">Select Your Role</label>

        <div className="input-wrapper">
          <User size={18} />

          <select
            id="role"
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="farmer">Farmer</option>
            <option value="buyer">Buyer</option>
            <option value="transporter">Transporter</option>
            <option value="admin">Administrator</option>
            <option value="others">Others</option>
          </select>
        </div>

        {/* OTHER ROLE */}
        {form.role === "others" && (
          <>
            <label htmlFor="otherRole">Specify Your Role</label>

            <div className="input-wrapper">
              <User size={18} />

              <input
                id="otherRole"
                name="otherRole"
                type="text"
                placeholder="Enter your role"
                value={form.otherRole}
                onChange={handleChange}
                required
              />
            </div>
          </>
        )}

        {/* MARKET STATUS */}
        <label htmlFor="marketStatus">
          Market Status Right Now
        </label>

        <div className="input-wrapper">
          <MapPin size={18} />

          <select
            id="marketStatus"
            name="marketStatus"
            value={form.marketStatus}
            onChange={handleChange}
          >
            <option value="Active">Active in the market</option>
            <option value="Preparing">Preparing to enter the market</option>
            <option value="Inactive">Currently inactive</option>
          </select>
        </div>

        {/* PASSWORD */}
        <label htmlFor="password">Password</label>

        <div className="input-wrapper">
          <Lock size={18} />

          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
            required
            minLength={8}
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label="Toggle password visibility"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {/* CONFIRM PASSWORD */}
        <label htmlFor="confirmPassword">
          Confirm Password
        </label>

        <div className="input-wrapper">
          <Lock size={18} />

          <input
            id="confirmPassword"
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            aria-label="Toggle confirm password visibility"
          >
            {showConfirmPassword
              ? <EyeOff size={18} />
              : <Eye size={18} />}
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <p className="auth-error">{error}</p>
        )}

        {/* SUBMIT */}
        <button
          type="submit"
          className="primary-button full-button"
        >
          Create Account
        </button>

        <p className="auth-bottom">
          Already have an account?{" "}
          <Link to="/login">Login here</Link>
        </p>

        <small className="demo-note">
          Demo registration only. Real account creation
          will be connected to Supabase later.
        </small>

      </form>

    </section>
  );
}

export default Register;
