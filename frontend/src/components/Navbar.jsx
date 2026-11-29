import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const {
    isAuthenticated,
    role,
    user,
    logout
  } = useAuth();

  const { itemCount } = useCart();

  return (
    <header className="navbar">
      <div className="navbar-inner">

        {/* Brand */}
        <Link
          to="/"
          className="brand"
        >
          MarketGrid
        </Link>

        {/* Navigation */}
        <nav className="nav-links">

          {/* Always visible */}
          <Link
            to="/products"
            className="nav-link"
          >
            Products
          </Link>

          {/* Guest */}
          {!isAuthenticated && (
            <>
              <Link
                to="/login"
                className="nav-link"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="nav-link"
              >
                Register
              </Link>
            </>
          )}

          {/* Customer */}
          {isAuthenticated &&
            role === "CUSTOMER" && (
              <>
                <Link
                  to="/orders"
                  className="nav-link"
                >
                  Orders
                </Link>

                <Link
                  to="/checkout"
                  className="nav-link"
                >
                  Cart
                  <span className="cart-count">
                    {itemCount}
                  </span>
                </Link>
              </>
            )}

          {/* Vendor */}
          {isAuthenticated &&
            role === "VENDOR" && (
              <Link
                to="/vendor"
                className="nav-link"
              >
                Vendor Dashboard
              </Link>
            )}

          {/* Admin */}
          {isAuthenticated &&
            role === "ADMIN" && (
              <Link
                to="/admin"
                className="nav-link"
              >
                Admin Dashboard
              </Link>
            )}

          {/* Logged-in user */}
          {isAuthenticated && (
            <>
              <span className="role-chip">
                {role}
              </span>

              {user?.email && (
                <span className="nav-link">
                  {user.email}
                </span>
              )}

              <button
                type="button"
                className="nav-link"
                onClick={logout}
              >
                Logout
              </button>
            </>
          )}

        </nav>
      </div>
    </header>
  );
}