
import { Link, NavLink } from "react-router";
import {
  Sprout,
  Menu,
  X,
  ChevronDown,
  Globe,
  LayoutDashboard
} from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [language, setLanguage] = useState("EN");

  const closeMenu = () => {
    setMenuOpen(false);
    setDashboardOpen(false);
  };

  return (
    <nav className="navbar">

      {/* LOGO */}
      <Link to="/" className="logo" onClick={closeMenu}>
        <Sprout size={30} />
        <span>
          IsokoLink <b>Rwanda</b>
        </span>
      </Link>

      {/* MOBILE MENU BUTTON */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* NAVIGATION LINKS */}
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>

        <NavLink to="/" onClick={closeMenu}>
          Home
        </NavLink>

        <NavLink to="/marketplace" onClick={closeMenu}>
          Marketplace
        </NavLink>

        <NavLink to="/ai-assistant" onClick={closeMenu}>
          AI Assistant
        </NavLink>

        {/* DASHBOARD DROPDOWN */}
        <div className={`dashboard-menu ${dashboardOpen ? "show" : ""}`}>

          <button
            className="dashboard-toggle"
            onClick={() => setDashboardOpen(!dashboardOpen)}
            aria-expanded={dashboardOpen}
          >
            <LayoutDashboard size={18} />
            Dashboards
            <ChevronDown size={16} />
          </button>

          <div className="dropdown-content">
            <Link to="/farmer-dashboard" onClick={closeMenu}>
              Farmer Dashboard
            </Link>

            <Link to="/buyer-dashboard" onClick={closeMenu}>
              Buyer Dashboard
            </Link>

            <Link to="/transporter-dashboard" onClick={closeMenu}>
              Transporter Dashboard
            </Link>

            <Link to="/admin-dashboard" onClick={closeMenu}>
              Admin Dashboard
            </Link>
          </div>

        </div>

        {/* LANGUAGE SELECTOR */}
        <div className="language-wrapper">
          <Globe size={18} />

          <select
            className="language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Choose language"
          >
            <option value="EN">English</option>
            <option value="RW">Kinyarwanda</option>
            <option value="FR">Français</option>
          </select>
        </div>

        {/* AUTHENTICATION */}
        <Link
          to="/login"
          className="login-link"
          onClick={closeMenu}
        >
          Login
        </Link>

        <Link
          to="/register"
          className="nav-button"
          onClick={closeMenu}
        >
          Get Started
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;
