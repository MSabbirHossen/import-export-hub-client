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
        group overflow-hidden rounded-[2rem]
        border border-slate-200 bg-white
        transition-all duration-300
        hover:-translate-y-2 hover:shadow-2xl
      "
    >
      {/* IMAGE */}
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <img
          src={imageSrc}
          alt={productName}
          className="
            h-full w-full object-cover
            transition-transform duration-500
            group-hover:scale-110
          "
        />

        {/* STOCK BADGE */}
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
          Stock:{" "}
          {quantity}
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
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {category}
          </span>

          {/* RATING */}
          <div className="flex items-center gap-1 text-sm font-semibold text-slate-700">
            <FaStar className="text-yellow-400" />
            {product?.rating || 0}
          </div>
        </div>

        {/* PRICE SECTION */}
        <div className="flex items-end justify-between rounded-2xl bg-slate-50 p-3">
          <div>
            <p className="text-xs text-slate-500">
              Price
            </p>

            <p className="text-xl font-black text-blue-600">
              {unitPrice.toFixed(2)} {currency}
            </p>
          </div>

          {/* SMALL INFO */}
          <div className="text-right text-xs text-slate-500">
            <p>Global Trade</p>
            <p>Available Now</p>
          </div>
        </div>

        {/* CTA */}
        <Link
          to={`/product/${productId || ""}`}
          className="
            mt-2 w-full rounded-2xl
            bg-slate-900 py-3 text-center
            font-semibold text-white
            transition hover:bg-slate-800
          "
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
