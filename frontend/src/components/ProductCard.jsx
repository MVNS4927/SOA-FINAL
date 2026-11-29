import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice, isActive } from "../utils/format";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [notice, setNotice] = useState("");

  const stock = Number(product.stock);
  const outOfStock = !(stock > 0);

  const handleAdd = () => {
    const added = addItem(product, 1);
    setNotice(added > 0 ? "Added to cart" : "Maximum available quantity is in your cart");
    setTimeout(() => setNotice(""), 2000);
  };

  return (
    <article className="card product-card">
      <Link to={`/products/${product.id}`} className="product-image-link">
        <ProductImage src={product.imageUrl} name={product.name} />
      </Link>

      <div className="product-body">
        <div className="product-meta">
          {product.category && <span className="category">{product.category}</span>}
          {isActive(product) && <span className="badge badge-active">Active</span>}
        </div>

        <h3 className="product-name">
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="product-description">{product.description}</p>

        <div className="product-footer">
          <div>
            <div className="price">{formatPrice(product.price)}</div>
            <div className={outOfStock ? "stock stock-out" : "stock"}>
              {outOfStock ? "Out of Stock" : `${stock} in stock`}
            </div>
          </div>
          <button type="button" className="btn btn-primary" disabled={outOfStock} onClick={handleAdd}>
            {outOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
        <div className="card-notice" aria-live="polite">
          {notice}
        </div>
      </div>
    </article>
  );
}
