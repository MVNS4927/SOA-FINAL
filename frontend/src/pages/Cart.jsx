import { Link, useNavigate } from "react-router-dom";
import ProductImage from "../components/ProductImage";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";

export default function Cart() {
  const { items, subtotal, total, increaseQuantity, decreaseQuantity, removeItem, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="page narrow center">
        <div className="empty">
          <h1>Your cart is empty</h1>
          <p className="muted">Add some products to get started.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Your cart</h1>
        <button type="button" className="btn btn-link" onClick={clearCart}>
          Empty cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {items.map((item) => (
            <div className="card cart-item" key={item.productId}>
              <ProductImage src={item.imageUrl} name={item.name} />
              <div className="cart-item-info">
                <Link to={`/products/${item.productId}`} className="cart-item-name">
                  {item.name}
                </Link>
                <div className="muted">{formatPrice(item.price)} each</div>
                <button type="button" className="btn btn-link btn-danger-link" onClick={() => removeItem(item.productId)}>
                  Remove
                </button>
              </div>

              <div className="stepper" aria-label={`Quantity for ${item.name}`}>
                <button
                  type="button"
                  onClick={() => decreaseQuantity(item.productId)}
                  disabled={item.quantity <= 1}
                  aria-label={`Decrease quantity of ${item.name}`}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => increaseQuantity(item.productId)}
                  disabled={Number.isFinite(Number(item.stock)) && item.quantity >= Number(item.stock)}
                  aria-label={`Increase quantity of ${item.name}`}
                >
                  +
                </button>
              </div>

              <div className="cart-item-total">{formatPrice(Number(item.price) * item.quantity)}</div>
            </div>
          ))}
        </div>

        <aside className="card cart-summary">
          <h2>Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <p className="muted small">
            Prices shown here are for reference. The final amount is calculated by the server when you place the order.
          </p>
          {!isAuthenticated && <p className="muted small">You will be asked to login at checkout.</p>}
          <button type="button" className="btn btn-primary btn-block" onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </button>
        </aside>
      </div>
    </div>
  );
}
