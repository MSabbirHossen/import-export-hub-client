import React from "react";

import { Link } from "react-router";

import { FaStar } from "react-icons/fa";

import { DEFAULT_PRODUCT_IMAGE } from "../utils/constants";

export default function ProductCard({ product }) {
  const productName =
    product?.productName || product?.name || "Unnamed Product";
  const unitPrice = Number(product?.unitPrice ?? product?.price ?? 0);
  const currency = product?.currency || "USD";
  const quantity = product?.quantity ?? product?.availableQuantity ?? 0;
  const category = product?.category || "Uncategorized";
  const imageSrc =
    product?.images?.[0] || product?.image || DEFAULT_PRODUCT_IMAGE;
  const productId = product?._id || product?.id;

  return (
    <div
      className="
        group overflow-hidden rounded-4xl
        border border-base-300 bg-base-100 text-base-content
        transition-all duration-300
        hover:-translate-y-2 hover:shadow-2xl
      "
    >
      {/* IMAGE */}
      <div className="relative h-56 overflow-hidden bg-base-200">
        <img
          src={imageSrc}
          alt={productName}
          loading="lazy"
          className="
            h-full w-full object-cover
            transition-transform duration-500
            group-hover:scale-110
          "
        />

        {/* STOCK BADGE */}
        <span className="absolute left-4 top-4 rounded-full bg-base-100/90 px-3 py-1 text-xs font-semibold text-base-content backdrop-blur">
          Stock: {quantity}
        </span>
      </div>

      {/* CONTENT */}
      <div className="flex flex-col gap-4 p-5">
        {/* TITLE */}
        <h2 className="line-clamp-2 text-lg font-black leading-snug">
          {productName}
        </h2>

        {/* META */}
        <div className="flex items-center justify-between">
          {/* COUNTRY */}
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {category}
          </span>

          {/* RATING */}
          <div className="flex items-center gap-1 text-sm font-semibold text-base-content/80">
            <FaStar className="text-yellow-400" />
            {product?.rating || 0}
          </div>
        </div>

        {/* PRICE SECTION */}
        <div className="flex items-end justify-between rounded-2xl bg-base-200 p-3">
          <div>
            <p className="text-xs text-base-content/60">Price</p>

            <p className="text-xl font-black text-primary">
              {unitPrice.toFixed(2)} {currency}
            </p>
          </div>

          {/* SMALL INFO */}
          <div className="text-right text-xs text-base-content/60">
            <p>Global Trade</p>
            <p>Available Now</p>
          </div>
        </div>

        {/* CTA */}
        <Link
          to={`/product/${productId || ""}`}
          className="
            mt-2 w-full rounded-2xl
            bg-base-content py-3 text-center
            font-semibold text-white dark:text-black
            hover:opacity-80 transition-opacity
          "
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
