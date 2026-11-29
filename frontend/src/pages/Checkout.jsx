import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import Field from "../components/Field";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/orderService";
import { formatPrice } from "../utils/format";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [shippingAddress, setShippingAddress] = useState("");
  const [addressError, setAddressError] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <div className="page narrow center">
        <div className="empty">
          <h1>Nothing to check out</h1>
          <p className="muted">Your cart is empty.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    const address = shippingAddress.trim();
    if (address.length < 10) {
      setAddressError("Please enter your full shipping address (at least 10 characters).");
      return;
    }
    setAddressError("");

    setSubmitting(true);
    try {
      await createOrder({ items, shippingAddress: address });
      clearCart();
      navigate("/orders", {
        replace: true,
        state: { message: "Order placed successfully.", kind: "success" },
      });
    } catch (err) {
      setError(err);
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <h1>Checkout</h1>
      <Alert kind="error" error={error} />

      <form className="cart-layout" onSubmit={handleSubmit} noValidate>
        <div>
          <div className="card checkout-section">
            <h2>Shipping address</h2>
            <Field
              as="textarea"
              id="shipping-address"
              label="Address"
              rows={4}
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              placeholder="House / street, city, state, PIN code"
              error={addressError}
            />
          </div>

          <div className="card checkout-section">
            <h2>Items</h2>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th className="num">Qty</th>
                    <th className="num">Price</th>
                    <th className="num">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.productId}>
                      <td>{item.name}</td>
                      <td className="num">{item.quantity}</td>
                      <td className="num">{formatPrice(item.price)}</td>
                      <td className="num">{formatPrice(Number(item.price) * item.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <aside className="card cart-summary">
          <h2>Order total</h2>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <p className="muted small">
            This total is an estimate. Final prices and stock are checked by the server when the order is placed.
          </p>
          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Placing order..." : "Place Order"}
          </button>
          <Link to="/cart" className="btn btn-secondary btn-block">
            Back to cart
          </Link>
        </aside>
      </form>
    </div>
  );
}
