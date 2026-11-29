import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
import OrderSummary from "../components/OrderSummary";
import { getOrder } from "../services/orderService";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setOrder(null);
    getOrder(id)
      .then((data) => {
        if (!cancelled) setOrder(data);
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
  }, [id]);

  return (
    <div className="page">
      <Link to="/orders" className="back-link">
        Back to orders
      </Link>
      {loading && <Loading text="Loading order..." />}
      <Alert kind="error" error={error} />
      {order && <OrderSummary order={order} />}
    </div>
  );
}
