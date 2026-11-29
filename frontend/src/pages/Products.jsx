import { useEffect, useMemo, useState } from "react";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";
import { isActive } from "../utils/format";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    let cancelled = false;
    getProducts()
      .then((list) => {
        if (!cancelled) setProducts(list.filter(isActive));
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

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category).filter(Boolean))].sort(),
    [products]
  );

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((p) => {
      if (category && p.category !== category) return false;
      if (!term) return true;
      return `${p.name} ${p.description}`.toLowerCase().includes(term);
    });
  }, [products, search, category]);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Products</h1>
        {!loading && !error && products.length > 0 && (
          <div className="filters">
            <input
              type="search"
              placeholder="Search products"
              aria-label="Search products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All categories</option>
              {categories.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {loading && <Loading text="Loading products..." />}
      <Alert kind="error" error={error} />

      {!loading && !error && products.length === 0 && (
        <div className="empty">
          <h2>No products available</h2>
          <p className="muted">There are no active products to show right now.</p>
        </div>
      )}

      {!loading && !error && products.length > 0 && visible.length === 0 && (
        <div className="empty">
          <h2>No matching products</h2>
          <p className="muted">Try a different search term or category.</p>
        </div>
      )}

      {visible.length > 0 && (
        <div className="product-grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
