
import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import {
  Truck,
  Package,
  CheckCircle,
  Clock,
  MapPin,
  ArrowRight
} from "lucide-react";

function TransporterDashboard() {
  // Temporary sample data.
  // Later, we will connect this to Supabase.
  const [deliveries] = useState([]);

  const pendingDeliveries = deliveries.filter(
    delivery => delivery.status === "Pending"
  );

  const completedDeliveries = deliveries.filter(
    delivery => delivery.status === "Completed"
  );

  return (
    <DashboardLayout
      title="Transporter Dashboard"
      subtitle="Manage your agricultural delivery activities."
    >
      {/* Welcome section */}
      <div className="dashboard-panel welcome-panel">
        <div>
          <h2>Welcome to IsokoLink Transport!</h2>
          <p>
            Connect with farmers and buyers, manage delivery requests,
            and help agricultural products reach their destinations.
          </p>
        </div>
        <Truck size={45} />
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <Truck />
          <p>Delivery Requests</p>
          <h2>{deliveries.length}</h2>
        </div>

        <div className="stat-card">
          <Clock />
          <p>Pending Deliveries</p>
          <h2>{pendingDeliveries.length}</h2>
        </div>

        <div className="stat-card">
          <CheckCircle />
          <p>Completed Deliveries</p>
          <h2>{completedDeliveries.length}</h2>
        </div>
      </div>

      {/* Delivery management */}
      <div className="dashboard-panel">
        <div className="panel-heading">
          <div>
            <h2>Delivery Management</h2>
            <p className="panel-description">
              View and manage your assigned deliveries.
            </p>
          </div>
          <Package size={25} />
        </div>

        {deliveries.length === 0 ? (
          <p className="empty-message">
            No delivery requests available yet.
            New requests will appear here when buyers or farmers
            request transportation.
          </p>
        ) : (
          <div className="delivery-list">
            {deliveries.map(delivery => (
              <div className="delivery-item" key={delivery.id}>
                <h3>{delivery.product}</h3>

                <p>
                  <MapPin size={16} />
                  Pickup: {delivery.pickup}
                </p>

                <p>
                  <MapPin size={16} />
                  Destination: {delivery.destination}
                </p>

                <span className="product-status">
                  {delivery.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delivery information */}
      <div className="dashboard-panel">
        <h2>Delivery Information</h2>

        <p className="panel-description">
          Your delivery management system will support:
        </p>

        <ul className="delivery-features">
          <li>View available delivery requests.</li>
          <li>See product pickup locations.</li>
          <li>View buyer delivery destinations.</li>
          <li>Update delivery progress and status.</li>
          <li>Track completed deliveries.</li>
        </ul>
      </div>

      {/* Quick action */}
      <div className="dashboard-panel">
        <h2>Explore the Marketplace</h2>
        <p className="panel-description">
          Discover agricultural products and connect with the
          IsokoLink community.
        </p>

        <button
          className="primary-button"
          onClick={() => window.location.href = "/marketplace"}
        >
          Visit Marketplace <ArrowRight size={18} />
        </button>
      </div>
    </DashboardLayout>
  );
}

export default TransporterDashboard;
