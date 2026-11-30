
import { Link, NavLink, useNavigate } from "react-router";

import {
  Home,
  Store,
  LogOut,
  Sprout,
  Users,
  ShoppingBasket,
  Truck,
  Menu,
  X,
  UserCircle
} from "lucide-react";

import { useState } from "react";

function DashboardLayout({ title, subtitle, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useNavigate();

  const closeSidebar = () => setSidebarOpen(false);

  const handleLogout = () => {
    closeSidebar();
    navigate("/login");
  };

  const dashboardLinks = [
    {
      name: "Farmer Dashboard",
      path: "/farmer-dashboard",
      icon: <Sprout size={19} />
    },
    {
      name: "Buyer Dashboard",
      path: "/buyer-dashboard",
      icon: <ShoppingBasket size={19} />
    },
    {
      name: "Transporter Dashboard",
      path: "/transporter-dashboard",
      icon: <Truck size={19} />
    },
    {
      name: "Admin Dashboard",
      path: "/admin-dashboard",
      icon: <Users size={19} />
    }
  ];

  return (
    <section className="dashboard-page">

      {/* MOBILE HEADER */}
      <header className="mobile-dashboard-header">

        <Link to="/" className="dashboard-logo" onClick={closeSidebar}>
          <Sprout size={25} />
          IsokoLink
        </Link>

        <button
          className="sidebar-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle dashboard menu"
          aria-expanded={sidebarOpen}
        >
          {sidebarOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </header>

      {/* SIDEBAR */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <Link
          to="/"
          className="dashboard-logo"
          onClick={closeSidebar}
        >
          <Sprout size={28} />
          <span>IsokoLink <b>Rwanda</b></span>
        </Link>

        <p className="sidebar-label">MAIN MENU</p>

        <NavLink
          to="/"
          className="sidebar-link"
          onClick={closeSidebar}
        >
          <Home size={19} />
          Home
        </NavLink>

        <NavLink
          to="/marketplace"
          className="sidebar-link"
          onClick={closeSidebar}
        >
          <Store size={19} />
          Marketplace
        </NavLink>

        <p className="sidebar-label">DASHBOARDS</p>

        {dashboardLinks.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className="sidebar-link"
            onClick={closeSidebar}
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}

        <div className="sidebar-bottom">

          <div className="sidebar-user">
            <UserCircle size={25} />
            <div>
              <strong>IsokoLink User</strong>
              <small>Welcome back</small>
            </div>
          </div>

          <button
            className="sidebar-link logout-link"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        <header className="dashboard-header">

          <div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>

          <div className="dashboard-profile">
            <UserCircle size={25} />
            <span>IsokoLink User</span>
          </div>

        </header>

        <div className="dashboard-content">
          {children}
        </div>

      </main>

    </section>
  );
}

export default DashboardLayout;
