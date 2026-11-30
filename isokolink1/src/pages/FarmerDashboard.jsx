
import { useState } from "react";
import DashboardLayout from "./DashboardLayout";

import {
  Plus,
  Package,
  ShoppingBag,
  DollarSign,
  Trash2,
  Search,
  Users,
  Sprout,
  MapPin
} from "lucide-react";

function FarmerDashboard() {
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    name: "",
    category: "Vegetables",
    price: "",
    quantity: "",
    location: ""
  });

  const [search, setSearch] = useState("");

  const [error, setError] = useState("");

  function addProduct(e) {
    e.preventDefault();

    setError("");

    if (
      !form.name.trim() ||
      !form.location.trim() ||
      Number(form.price) <= 0 ||
      Number(form.quantity) <= 0
    ) {
      setError("Please enter valid product information.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      ...form,
      name: form.name.trim(),
      price: Number(form.price),
      quantity: Number(form.quantity),
      status: "Available"
    };

    setProducts((previous) => [newProduct, ...previous]);

    setForm({
      name: "",
      category: "Vegetables",
      price: "",
      quantity: "",
      location: ""
    });
  }

  function deleteProduct(id) {
    setProducts((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) ||
    product.category.toLowerCase().includes(search.toLowerCase())
  );

  const totalQuantity = products.reduce(
    (total, product) => total + product.quantity,
    0
  );

  const totalValue = products.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  return (
    <DashboardLayout
      title="Farmer Dashboard"
      subtitle="Manage your agricultural products and market opportunities."
    >

      {/* WELCOME SECTION */}
      <div className="farmer-welcome">
        <div>
          <span>FARMER CENTER</span>
          <h2>Welcome to Your Farm Dashboard!</h2>
          <p>
            Publish your products, reach buyers and explore
            agricultural market opportunities.
          </p>
        </div>

        <Sprout size={55} />
      </div>

      {/* STATISTICS */}
      <div className="stats-grid">

        <div className="stat-card">
          <Package size={28} />
          <p>Total Products</p>
          <h2>{products.length}</h2>
        </div>

        <div className="stat-card">
          <ShoppingBag size={28} />
          <p>Total Quantity</p>
          <h2>{totalQuantity}</h2>
        </div>

        <div className="stat-card">
          <DollarSign size={28} />
          <p>Estimated Stock Value</p>
          <h2>{totalValue.toLocaleString()} RWF</h2>
        </div>

      </div>

      {/* ADD PRODUCT */}
      <div className="dashboard-panel">

        <h2>
          <Plus size={22} />
          Publish New Product
        </h2>

        <p className="panel-description">
          Enter your agricultural product information below.
        </p>

        <form className="product-form" onSubmit={addProduct}>

          <input
            type="text"
            required
            placeholder="Product name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <select
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          >
            <option>Vegetables</option>
            <option>Fruits</option>
            <option>Grains</option>
            <option>Potatoes</option>
            <option>Beans</option>
            <option>Coffee and Tea</option>
            <option>Livestock Products</option>
          </select>

          <input
            type="number"
            min="1"
            required
            placeholder="Price (RWF)"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: e.target.value })
            }
          />

          <input
            type="number"
            min="1"
            required
            placeholder="Quantity (kg or units)"
            value={form.quantity}
            onChange={(e) =>
              setForm({ ...form, quantity: e.target.value })
            }
          />

          <input
            type="text"
            required
            placeholder="Product location (e.g. Rubavu)"
            value={form.location}
            onChange={(e) =>
              setForm({ ...form, location: e.target.value })
            }
          />

          {error && (
            <p className="auth-error">{error}</p>
          )}

          <button className="primary-button" type="submit">
            <Plus size={18} />
            Publish Product
          </button>

        </form>
      </div>

      {/* MY PRODUCTS */}
      <div className="dashboard-panel">

        <div className="panel-heading">
          <div>
            <h2>My Products</h2>
            <p>Manage your published agricultural products.</p>
          </div>

          <Package size={25} />
        </div>

        {/* SEARCH */}
        <div className="product-search">
          <Search size={19} />

          <input
            type="search"
            placeholder="Search your products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredProducts.length === 0 ? (

          <p className="empty-message">
            {products.length === 0
              ? "You have not published any products yet."
              : "No products match your search."}
          </p>

        ) : (

          <div className="table-wrapper">

            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (

                  <tr key={product.id}>

                    <td>{product.name}</td>

                    <td>{product.category}</td>

                    <td>
                      {product.price.toLocaleString()} RWF
                    </td>

                    <td>{product.quantity}</td>

                    <td>
                      <MapPin size={14} />
                      {product.location}
                    </td>

                    <td>
                      <span className="product-status">
                        {product.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => deleteProduct(product.id)}
                        aria-label={`Delete ${product.name}`}
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </td>

                  </tr>

                ))}
              </tbody>
            </table>

          </div>

        )}

      </div>

      {/* SMART GROUP SELLING */}
      <div className="dashboard-panel group-selling-panel">

        <Users size={35} />

        <h2>Smart Group Selling</h2>

        <p>
          Work together with other farmers to combine your
          agricultural products into larger offers. This can
          help attract buyers and reduce transportation costs.
        </p>

        <button
          type="button"
          className="primary-button"
          onClick={() =>
            alert("Smart Group Selling will be developed in the next stage.")
          }
        >
          Explore Group Selling
        </button>

      </div>

    </DashboardLayout>
  );
}

export default FarmerDashboard;
