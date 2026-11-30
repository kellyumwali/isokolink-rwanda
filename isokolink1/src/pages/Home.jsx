
import { Link } from "react-router";

import {
  Sprout,
  ShoppingBasket,
  Truck,
  ArrowRight,
  Leaf,
  Coffee,
  Wheat,
  Apple,
  Users,
  MapPin,
  ShieldCheck,
  TrendingUp
} from "lucide-react";

const categories = [
  { name: "Vegetables", icon: <Leaf /> },
  { name: "Fruits", icon: <Apple /> },
  { name: "Grains", icon: <Wheat /> },
  { name: "Potatoes", icon: <Sprout /> },
  { name: "Beans", icon: <ShoppingBasket /> },
  { name: "Coffee and Tea", icon: <Coffee /> },
  { name: "Livestock Products", icon: <Truck /> }
];

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">

          <span className="hero-label">
            WELCOME TO ISOKOLINK RWANDA
          </span>

          <h1>
            Fresh Products.
            <br />
            Better Markets.
            <br />
            Stronger Farmers.
          </h1>

          <p>
            Connecting farmers directly with buyers and transporters
            through one agricultural marketplace.
          </p>

          <div className="hero-buttons">

            <Link to="/marketplace" className="primary-button">
              Explore Marketplace
              <ArrowRight size={18} />
            </Link>

            <Link to="/register" className="secondary-button">
              Join IsokoLink
            </Link>

          </div>

          <p className="hero-location">
            <MapPin size={17} />
            Starting in Rubavu, Rwanda
          </p>

        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="section">

        <div className="section-heading">
          <span>WHAT WE OFFER</span>

          <h2>Explore Our Categories</h2>

          <p>
            Discover agricultural products from local farmers
            across Rwanda.
          </p>
        </div>

        <div className="category-grid">

          {categories.map((category) => (
            <Link
              to="/marketplace"
              className="category-card"
              key={category.name}
            >
              <div className="category-icon">
                {category.icon}
              </div>

              <h3>{category.name}</h3>

              <ArrowRight size={18} />

            </Link>
          ))}

        </div>
      </section>

      {/* SMART GROUP SELLING */}
      <section className="section group-selling-section">

        <div className="group-selling-content">

          <div className="group-selling-icon">
            <Users size={45} />
          </div>

          <span>SMART GROUP SELLING</span>

          <h2>
            Together, Farmers Can Reach Bigger Markets
          </h2>

          <p>
            IsokoLink brings farmers together to combine their
            agricultural products into larger offers. This helps
            buyers access bigger quantities and creates opportunities
            to reduce transportation costs.
          </p>

          <Link to="/marketplace" className="primary-button">
            Discover Opportunities
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

      {/* BENEFITS SECTION */}
      <section className="section benefits-section">

        <div className="section-heading">
          <span>OUR PLATFORM</span>

          <h2>One Platform, Many Opportunities</h2>

          <p>
            We connect different agricultural market participants
            in one place.
          </p>
        </div>

        <div className="benefit-grid">

          <article className="benefit-card">

            <Sprout size={35} />

            <h3>For Farmers</h3>

            <p>
              Publish your agricultural products, reach buyers
              and explore group-selling opportunities.
            </p>

            <Link to="/farmer-dashboard">
              Farmer Dashboard →
            </Link>

          </article>

          <article className="benefit-card">

            <ShoppingBasket size={35} />

            <h3>For Buyers</h3>

            <p>
              Discover agricultural products, compare available
              offers and connect with farmers.
            </p>

            <Link to="/buyer-dashboard">
              Buyer Dashboard →
            </Link>

          </article>

          <article className="benefit-card">

            <Truck size={35} />

            <h3>For Transporters</h3>

            <p>
              Connect with farmers and buyers and manage
              agricultural delivery requests.
            </p>

            <Link to="/transporter-dashboard">
              Transporter Dashboard →
            </Link>

          </article>

        </div>
      </section>

      {/* WHY ISOKOLINK */}
      <section className="section why-section">

        <div className="section-heading">
          <span>WHY ISOKOLINK?</span>

          <h2>Building Better Agricultural Connections</h2>
        </div>

        <div className="why-grid">

          <article className="why-card">
            <TrendingUp size={32} />
            <h3>Better Opportunities</h3>
            <p>
              Help farmers reach more potential customers
              through a shared marketplace.
            </p>
          </article>

          <article className="why-card">
            <ShieldCheck size={32} />
            <h3>Market Transparency</h3>
            <p>
              Make product information and seller details
              easier to access.
            </p>
          </article>

          <article className="why-card">
            <Truck size={32} />
            <h3>Transport Connections</h3>
            <p>
              Connect agricultural sellers with transport
              service providers.
            </p>
          </article>

        </div>

      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="section cta-section">

        <h2>
          Ready to Join IsokoLink Rwanda?
        </h2>

        <p>
          Become part of a growing agricultural marketplace
          connecting farmers, buyers and transporters.
        </p>

        <Link to="/register" className="primary-button">
          Create Your Account
          <ArrowRight size={18} />
        </Link>

      </section>

    </>
  );
}

export default Home;
