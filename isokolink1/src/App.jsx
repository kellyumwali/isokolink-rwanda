
import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Main pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Marketplace from "./pages/Marketplace";

// User dashboards
import FarmerDashboard from "./pages/FarmerDashboard";
import BuyerDashboard from "./pages/BuyerDashboard";
import TransporterDashboard from "./pages/TransporterDashboard";
import AdminDashboard from "./pages/AdminDashboard";

// Other features
import AIAssistant from "./pages/AIAssistant";
import CurrencyExchange from "./components/CurrencyExchange";
import GroupSelling from "./components/GroupSelling";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main className="app-main">
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Marketplace */}
          <Route path="/marketplace" element={<Marketplace />} />

          {/* Dashboards */}
          <Route
            path="/farmer-dashboard"
            element={<FarmerDashboard />}
          />

          <Route
            path="/buyer-dashboard"
            element={<BuyerDashboard />}
          />

          <Route
            path="/transporter-dashboard"
            element={<TransporterDashboard />}
          />

          <Route
            path="/admin-dashboard"
            element={<AdminDashboard />}
          />

          {/* AI Assistant */}
          <Route
            path="/ai-assistant"
            element={<AIAssistant />}
          />

          {/* Group Selling */}
          <Route
            path="/group-selling"
            element={<GroupSelling />}
          />

          {/* Currency Exchange */}
          <Route
            path="/currency-exchange"
            element={<CurrencyExchange />}
          />

          {/* Unknown pages */}
          <Route
            path="*"
            element={
              <div className="not-found">
                <h2>Page not found</h2>
                <p>The page you are looking for does not exist.</p>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
