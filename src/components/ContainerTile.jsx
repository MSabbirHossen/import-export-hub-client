import { Link } from "react-router";
import { formatMoney, formatQuantity, paintFor, tidyCase } from "../utils/helpers";
import ProductImage from "./ProductImage";

export default function ContainerTile({ product, index = 0, className = "" }) {
  const soldOut = product.availableQuantity === 0;

  return (
    <Link
      to={`/product/${product._id}`}
      style={{ "--i": index }}
      className={`container-box lower group flex min-h-40 items-stretch ${paintFor(product.category)} ${className}`}
    >
      <ProductImage
        product={product}
        width={400}
        alt=""
        eager
        className="my-3 ml-5 w-[34%] shrink-0 border-2 border-black/35"
      />
      <span className="marking flex min-w-0 flex-1 flex-col justify-between py-3 pr-5 pl-4">
        <span>
          <span className="line-clamp-2 text-lg leading-tight font-bold decoration-2 underline-offset-4 group-hover:underline">
            {product.name}
          </span>
          <span className="mt-1 block text-sm">
            {tidyCase(product.category)} from {product.originCountry}
          </span>
        </span>
        <span className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3">
          <span className="text-xl font-bold">
            {formatMoney(product.price, product.currency)}
          </span>
          <span className="text-sm">
            {soldOut
              ? "Sold out"
              : `${formatQuantity(product.availableQuantity, product.unit)} in stock`}
          </span>
        </span>
      </span>
    </Link>
  );
}
