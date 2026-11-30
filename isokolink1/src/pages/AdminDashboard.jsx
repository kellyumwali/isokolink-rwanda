
import { useState } from "react";
import { Link } from "react-router";
import DashboardLayout from "../components/DashboardLayout";
import {
  Users,
  Package,
  ShoppingBag,
  BarChart3,
  ClipboardList,
  Settings,
  ArrowRight
} from "lucide-react";

function AdminDashboard() {
  // Temporary data. We will connect these to Supabase later.
  const [users] = useState([]);
  const [products] = useState([]);
  const [orders] = useState([]);

  const completedOrders = orders.filter(
    order => order.status === "Completed"
  );

  const adminOptions = [
    {
      title: "User Management",
      description: "Manage farmer, buyer and transporter accounts.",
      icon: Users,
      link: "/admin/users"
    },
    {
      title: "Product Management",
      description: "Review agricultural products published on the platform.",
      icon: Package,
      link: "/admin/products"
    },
    {
      title: "Order Management",
      description: "Monitor platform orders and their statuses.",
      icon: ShoppingBag,
      link: "/admin/orders"
    },
    {
      title: "Platform Reports",
      description: "Review platform activity and performance.",
      icon: BarChart3,
      link: "/admin/reports"
    }
  ];

  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle="Monitor and manage the IsokoLink platform."
    >
      {/* Welcome section */}
      <div className="dashboard-panel welcome-panel">
        <div>
          <h2>Welcome, Administrator!</h2>
          <p>
            Manage IsokoLink Rwanda and monitor activities
            across the agricultural marketplace.
          </p>
        </div>
        <Settings size={40} />
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <Users />
          <p>Total Users</p>
          <h2>{users.length}</h2>
        </div>

        <div className="stat-card">
          <Package />
          <p>Total Products</p>
          <h2>{products.length}</h2>
        </div>

        <div className="stat-card">
          <ShoppingBag />
          <p>Total Orders</p>
          <h2>{orders.length}</h2>
        </div>

        <div className="stat-card">
          <BarChart3 />
          <p>Completed Orders</p>
          <h2>{completedOrders.length}</h2>
        </div>
      </div>

      {/* Platform management */}
      <div className="dashboard-panel">
        <div className="panel-heading">
          <div>
            <h2>Platform Management</h2>
            <p className="panel-description">
              Select an area of the platform to manage.
            </p>
          </div>
          <ClipboardList size={25} />
        </div>

        <div className="admin-options">
          {adminOptions.map((option, index) => {
            const Icon = option.icon;

            return (
              <article key={index} className="admin-option-card">
                <Icon size={28} />

                <h3>{option.title}</h3>

                <p>{option.description}</p>

                <Link to={option.link} className="admin-option-link">
                  Manage <ArrowRight size={16} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>

      {/* Recent activity */}
      <div className="dashboard-panel">
        <h2>Recent Platform Activity</h2>

        <p className="empty-message">
          No platform activity is available yet.
          New registrations, products and orders will appear here
          after database integration.
        </p>
      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;
