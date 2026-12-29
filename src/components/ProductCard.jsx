import { Link } from "react-router";
import { formatMoney, formatQuantity, tidyCase } from "../utils/helpers";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }) {
  const soldOut = product.availableQuantity === 0;

  return (
    <article className="group relative">
      <ProductImage product={product} alt="" className="aspect-[4/3] w-full" />
      <div className="mt-3 flex items-start justify-between gap-4">
        <h2 className="text-base leading-snug font-semibold" style={{ fontStretch: "100%" }}>
          <Link
            to={`/product/${product._id}`}
            className="underline-offset-4 group-hover:underline after:absolute after:inset-0"
          >
            {product.name}
          </Link>
        </h2>
        <p className="shrink-0 font-bold">
          {formatMoney(product.price, product.currency)}
        </p>
      </div>
      <p className="mt-1 text-sm text-muted">
        {tidyCase(product.category)} from {product.originCountry}
      </p>
      <p className={`mt-0.5 text-sm ${soldOut ? "font-semibold text-danger" : "text-muted"}`}>
        {soldOut
          ? "Sold out"
          : `${formatQuantity(product.availableQuantity, product.unit)} in stock`}
      </p>
    </article>
  );
}
