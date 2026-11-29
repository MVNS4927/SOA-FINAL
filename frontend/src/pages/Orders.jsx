import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
import OrderSummary from "../components/OrderSummary";
import { getOrders } from "../services/orderService";

export default function Orders() {
  const location = useLocation();
  const navigate = useNavigate();
  const [flash] = useState(() => location.state?.message || "");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Show the "order placed" message once, not again after a page refresh.
  useEffect(() => {
    if (location.state?.message) navigate(location.pathname, { replace: true, state: null });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let cancelled = false;
    getOrders()
      .then((list) => {
        if (!cancelled) setOrders([...list].sort((a, b) => Number(b.id) - Number(a.id)));
      })
      .catch((err) => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="page">
      <h1>My orders</h1>
      <Alert kind="success">{flash}</Alert>
      {loading && <Loading text="Loading orders..." />}
      <Alert kind="error" error={error} />

      {!loading && !error && orders.length === 0 && (
        <div className="empty">
          <h2>No orders yet</h2>
          <p className="muted">Orders you place will appear here.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      )}

      <div className="order-list">
        {orders.map((order) => (
          <OrderSummary key={order.id} order={order} showDetailsLink />
        ))}
      </div>
    </div>
  );
}
