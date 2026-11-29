import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
import ProductImage from "../components/ProductImage";
import { useCart } from "../context/CartContext";
import { getProduct } from "../services/productService";
import { formatPrice, isActive } from "../utils/format";

export default function ProductDetails() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setProduct(null);
    setQuantity(1);
    setNotice(null);
    getProduct(id)
      .then((data) => {
        if (!cancelled) setProduct(data);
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

  if (loading) return <div className="page"><Loading text="Loading product..." /></div>;

  if (error || !product) {
    return (
      <div className="page">
        <Alert kind="error" error={error || { message: "Product not found." }} />
        <Link to="/products" className="btn btn-secondary">
          Back to products
        </Link>
      </div>
    );
  }

  const stock = Number(product.stock);
  const available = isActive(product) && stock > 0;

  const handleAdd = () => {
    const added = addItem(product, quantity);
    setNotice(
      added > 0
        ? { kind: "success", text: `Added ${added} to your cart.` }
        : { kind: "info", text: "The maximum available quantity is already in your cart." }
    );
  };

  return (
    <div className="page">
      <Link to="/products" className="back-link">
        Back to products
      </Link>

      <div className="card details">
        <ProductImage src={product.imageUrl} name={product.name} large />

        <div className="details-body">
          <div className="product-meta">
            {product.category && <span className="category">{product.category}</span>}
            <span className={isActive(product) ? "badge badge-active" : "badge badge-inactive"}>
              {isActive(product) ? "Active" : "Inactive"}
            </span>
          </div>
          <h1>{product.name}</h1>
          <div className="price price-large">{formatPrice(product.price)}</div>
          <p className="details-description">{product.description}</p>

          <dl className="spec">
            <div>
              <dt>Availability</dt>
              <dd className={stock > 0 ? "" : "stock-out"}>
                {stock > 0 ? `${stock} in stock` : "Out of Stock"}
              </dd>
            </div>
            {product.vendorId != null && (
              <div>
                <dt>Vendor</dt>
                <dd>#{product.vendorId}</dd>
              </div>
            )}
          </dl>

          {!isActive(product) && <Alert kind="info">This product is currently not available.</Alert>}

          <div className="buy-row">
            <div className="stepper" aria-label="Quantity">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={!available || quantity <= 1}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
                disabled={!available || quantity >= stock}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button type="button" className="btn btn-primary" disabled={!available} onClick={handleAdd}>
              {available ? "Add to Cart" : "Out of Stock"}
            </button>
          </div>

          {notice && (
            <Alert kind={notice.kind}>
              {notice.text}{" "}
              {notice.kind === "success" && <Link to="/cart">View cart</Link>}
            </Alert>
          )}
        </div>
      </div>
    </div>
  );
}
