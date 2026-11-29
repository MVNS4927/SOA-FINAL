import { useState } from "react";

// Shows the product image when a URL exists and loads; otherwise a neutral placeholder.
export default function ProductImage({ src, name, large = false }) {
  const [failed, setFailed] = useState(false);
  const className = large ? "product-image product-image-large" : "product-image";

  if (!src || failed) {
    return (
      <div className={`${className} product-image-empty`} aria-hidden="true">
        <span>{(name || "?").charAt(0).toUpperCase()}</span>
      </div>
    );
  }
  return <img className={className} src={src} alt={name || "Product"} onError={() => setFailed(true)} />;
}
