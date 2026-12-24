import { useState } from "react";
import { paintFor, sizedImage } from "../utils/helpers";

// Falls back to a plain container side when a listing's photo link is broken.
export default function ProductImage({ product, width = 600, className = "", eager, alt }) {
  const src = sizedImage(product?.image, width);
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <div
        className={`container-box ${paintFor(product?.category)} ${className}`}
        role={alt === "" ? undefined : "img"}
        aria-label={alt === "" ? undefined : `${product?.name || "Product"}, no photo`}
      />
    );
  }
  return (
    <img
      src={src}
      alt={alt ?? product.name}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={`bg-sunken object-cover ${className}`}
    />
  );
}
