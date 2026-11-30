
import { Link } from "react-router";
import DashboardLayout from "../components/DashboardLayout";
import {
  ShoppingBag,
  Package,
  Heart,
  Search,
  ArrowRight
} from "lucide-react";

function BuyerDashboard() {
  const orders = [];
  const savedProducts = [];

  return (
    <DashboardLayout
      title="Buyer Dashboard"
      subtitle="Discover products and manage your purchases."
    >
      {/* Welcome section */}
      <div className="dashboard-panel welcome-panel">
        <div>
          <h2>Welcome to your Buyer Dashboard!</h2>
          <p>
            Explore agricultural products from farmers in Rubavu
            and discover fresh products for your needs.
          </p>

          <Link to="/marketplace" className="primary-button">
            Browse Marketplace <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <ShoppingBag />
          <p>My Orders</p>
          <h2>{orders.length}</h2>
        </div>

        <div className="stat-card">
          <Package />
          <p>Completed Orders</p>
          <h2>
            {orders.filter(order => order.status === "Completed").length}
          </h2>
        </div>

        <div className="stat-card">
          <Heart />
          <p>Saved Products</p>
          <h2>{savedProducts.length}</h2>
        </div>
      </div>

      {/* Quick action */}
      <div className="dashboard-panel">
        <div className="panel-heading">
          <div>
            <h2>Find Agricultural Products</h2>
            <p className="panel-description">
              Discover products offered by farmers.
            </p>
          </div>
          <Search size={25} />
        </div>

        <Link to="/marketplace" className="primary-button">
          Explore Products <ArrowRight size={18} />
        </Link>
      </div>

      {/* Recent orders */}
      <div className="dashboard-panel">
        <h2>Recent Orders</h2>

        {orders.length === 0 ? (
          <p className="empty-message">
            You have no orders yet. Your orders will appear here
            after you purchase products.
          </p>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-item">
                <h3>{order.product}</h3>
                <p>Status: {order.status}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Saved products */}
      <div className="dashboard-panel">
        <h2>My Saved Products</h2>

        {savedProducts.length === 0 ? (
          <p className="empty-message">
            You have not saved any products yet.
            Visit the marketplace to discover products.
          </p>
        ) : (
          <p>Your saved products will appear here.</p>
        )}

        <Link to="/marketplace" className="secondary-button">
          Discover Products
        </Link>
      </div>
    </DashboardLayout>
  );
}

export default BuyerDashboard;
