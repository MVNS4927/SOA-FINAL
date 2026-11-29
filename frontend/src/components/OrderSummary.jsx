import { Link } from "react-router-dom";
import { formatDate, formatPrice } from "../utils/format";
import StatusBadge from "./StatusBadge";

// Shared by the Orders list and the Order details page.
export default function OrderSummary({ order, showDetailsLink = false }) {
  const items = Array.isArray(order.items) ? order.items : [];

  return (
    <section className="card order-card">
      <header className="order-header">
        <div>
          <h2 className="order-title">Order #{order.id}</h2>
          <div className="muted">Placed on {formatDate(order.createdAt)}</div>
        </div>
        <StatusBadge status={order.status} />
      </header>

      <dl className="order-info">
        <div>
          <dt>Shipping address</dt>
          <dd>{order.shippingAddress || "-"}</dd>
        </div>
        {order.updatedAt && order.updatedAt !== order.createdAt && (
          <div>
            <dt>Last updated</dt>
            <dd>{formatDate(order.updatedAt)}</dd>
          </div>
        )}
      </dl>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th className="num">Qty</th>
              <th className="num">Unit price</th>
              <th className="num">Subtotal</th>
              <th>Item status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={item.id ?? `${item.productId}-${index}`}>
                <td>
                  <Link to={`/products/${item.productId}`}>
                    {item.productName || `Product #${item.productId}`}
                  </Link>
                  {item.vendorId != null && <div className="muted small">Vendor #{item.vendorId}</div>}
                </td>
                <td className="num">{item.quantity}</td>
                <td className="num">{formatPrice(item.unitPrice)}</td>
                <td className="num">{formatPrice(item.subtotal)}</td>
                <td>
                  <StatusBadge status={item.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="order-footer">
        {showDetailsLink ? (
          <Link to={`/orders/${order.id}`} className="btn btn-secondary">
            View details
          </Link>
        ) : (
          <span />
        )}
        <div className="order-total">
          <span>Total amount</span>
          <strong>{formatPrice(order.totalAmount)}</strong>
        </div>
      </footer>
    </section>
  );
}
