import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <h1>MarketGrid</h1>
          <p className="hero-subtitle">Multi-Vendor E-Commerce Platform</p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-accent btn-lg">
              Browse Products
            </Link>
            {isAuthenticated ? (
              <Link to="/orders" className="btn btn-outline-light btn-lg">
                My Orders
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-light btn-lg">
                  Login
                </Link>
                <Link to="/register" className="btn btn-outline-light btn-lg">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="page">
        <div className="feature-row">
          <div className="card feature">
            <h3>Many vendors, one store</h3>
            <p>Browse products listed by different vendors in a single catalogue.</p>
          </div>
          <div className="card feature">
            <h3>One cart, one checkout</h3>
            <p>Add items from any vendor and place them together in a single order.</p>
          </div>
          <div className="card feature">
            <h3>Track your orders</h3>
            <p>See the status of every order and of each item inside it.</p>
          </div>
        </div>
      </section>
    </>
  );
}
