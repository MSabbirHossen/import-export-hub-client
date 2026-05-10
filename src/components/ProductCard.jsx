// ProductCard component - displays a product in a grid card format
import React from "react";
import { Link } from "react-router";
import { FaStar } from "react-icons/fa";
import { DEFAULT_PRODUCT_IMAGE } from "../utils/constants";

export default function ProductCard({ product }) {
  return (
    <div className="card bg-base-100 shadow-md hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <figure className="h-48 overflow-hidden bg-gray-200">
        <img
          src={product.image || DEFAULT_PRODUCT_IMAGE}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform"
        />
      </figure>

      {/* Card Body */}
      <div className="card-body p-4">
        {/* Product Name */}
        <h2 className="card-title text-lg line-clamp-2">{product.name}</h2>

        {/* Origin Country and Rating */}
        <div className="flex justify-between items-center text-sm">
          <span className="badge badge-outline">{product.originCountry}</span>
          <div className="flex items-center gap-1">
            <FaStar className="text-yellow-400" />
            <span className="font-semibold">{product.rating || 0}</span>
          </div>
        </div>

        {/* Price and Quantity */}
        <div className="flex justify-between items-center my-2">
          <span className="text-lg font-bold text-primary">
            ${product.price?.toFixed(2) || "0.00"}
          </span>
          <span className="text-xs bg-info text-info-content px-2 py-1 rounded">
            Stock: {product.availableQuantity || 0}
          </span>
        </div>

        {/* See Details Button */}
        <div className="card-actions justify-end mt-4">
          <Link
            to={`/product/${product.id}`}
            className="btn btn-sm btn-primary w-full"
          >
            See Details
          </Link>
        </div>
      </div>
    </div>
  );
}
