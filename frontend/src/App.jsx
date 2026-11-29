import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";

import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";

import VendorDashboard from "./pages/VendorDashboard";
import VendorRegister from "./pages/VendorRegister";
import AddProduct from "./pages/AddProduct";

import AdminDashboard from "./pages/AdminDashboard";

function NotFound() {
  return (
    <main className="page">
      <section className="container">
        <div className="empty-state">
          <h1>404</h1>
          <h2>Page Not Found</h2>
          <p>
            The page you are looking for does not exist.
          </p>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        {/* =========================
            PUBLIC ROUTES
           ========================= */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/products/:id"
          element={<ProductDetails />}
        />

        {/* =========================
            CUSTOMER ROUTES
           ========================= */}

        <Route element={<ProtectedRoute />}>
          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route
            path="/orders"
            element={<Orders />}
          />

          <Route
            path="/orders/:id"
            element={<OrderDetails />}
          />
        </Route>

        {/* =========================
            VENDOR ROUTES
           ========================= */}

        <Route
          element={
            <RoleRoute roles={["VENDOR"]} />
          }
        >
          <Route
            path="/vendor"
            element={<VendorDashboard />}
          />

          <Route
            path="/vendor/register"
            element={<VendorRegister />}
          />

          <Route
            path="/vendor/products/new"
            element={<AddProduct />}
          />
        </Route>

        {/* =========================
            ADMIN ROUTES
           ========================= */}

        <Route
          element={
            <RoleRoute roles={["ADMIN"]} />
          }
        >
          <Route
            path="/admin"
            element={<AdminDashboard />}
          />
        </Route>

        {/* =========================
            FALLBACK
           ========================= */}

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </div>
  );
}