// My Imports page - shows products imported by current user
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useImports } from "../hooks/useImports";
import { showSuccess, showError } from "../utils/helpers";
import { FaStar, FaTrash } from "react-icons/fa";
import { DEFAULT_PRODUCT_IMAGE } from "../utils/constants";

export default function MyImportsPage() {
  const { user } = useAuth();
  const { imports, fetchUserImports, removeImport, loading } = useImports();
  const [loadingImports, setLoadingImports] = useState(true);

  useEffect(() => {
    document.title = "My Imports - Import Export Hub";
    loadImports();
  }, []);

  const loadImports = async () => {
    try {
      setLoadingImports(true);
      if (user?.uid) {
        await fetchUserImports(user.uid);
      }
    } catch (error) {
      showError("Failed to load imports");
    } finally {
      setLoadingImports(false);
    }
  };

  // Remove import
  const handleRemove = async (importId) => {
    if (window.confirm("Are you sure you want to remove this import?")) {
      try {
        await removeImport(importId);
        showSuccess("Import removed successfully");
      } catch (error) {
        showError("Failed to remove import: " + error.message);
      }
    }
  };

  if (loadingImports) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2">My Imports</h1>
        <p className="text-gray-600">View and manage your imported products</p>
      </div>

      {/* Imports Grid */}
      {imports.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {imports.map((importItem) => (
            <div key={importItem.id} className="card bg-base-100 shadow-md">
              {/* Product Image */}
              <figure className="h-48 overflow-hidden bg-gray-200">
                <img
                  src={importItem.productData?.image || DEFAULT_PRODUCT_IMAGE}
                  alt={importItem.productData?.name}
                  className="w-full h-full object-cover"
                />
              </figure>

              {/* Card Body */}
              <div className="card-body p-4">
                {/* Product Name */}
                <h2 className="card-title text-lg line-clamp-2">
                  {importItem.productData?.name}
                </h2>

                {/* Origin and Rating */}
                <div className="flex justify-between items-center text-sm mb-2">
                  <span className="badge badge-outline">
                    {importItem.productData?.originCountry}
                  </span>
                  <div className="flex items-center gap-1">
                    <FaStar className="text-yellow-400" />
                    <span>{importItem.productData?.rating || 0}</span>
                  </div>
                </div>

                {/* Price and Quantity */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-primary">
                    ${importItem.productData?.price?.toFixed(2)}
                  </span>
                  <span className="badge badge-success">
                    Qty: {importItem.quantity}
                  </span>
                </div>

                {/* Total Price */}
                <div className="bg-base-200 p-2 rounded mb-4">
                  <p className="text-sm text-gray-600">Total</p>
                  <p className="text-lg font-bold">
                    $
                    {(
                      (importItem.productData?.price || 0) * importItem.quantity
                    ).toFixed(2)}
                  </p>
                </div>

                {/* Imported Date */}
                <p className="text-xs text-gray-500 mb-4">
                  Imported on{" "}
                  {new Date(
                    importItem.createdAt?.toDate?.() || new Date(),
                  ).toLocaleDateString()}
                </p>

                {/* Actions */}
                <div className="card-actions gap-2">
                  <Link
                    to={`/product/${importItem.productId}`}
                    className="btn btn-sm btn-outline btn-primary flex-1"
                  >
                    View Product
                  </Link>
                  <button
                    onClick={() => handleRemove(importItem.id)}
                    className="btn btn-sm btn-outline btn-error gap-1"
                    disabled={loading}
                  >
                    <FaTrash /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">
            You haven't imported any products yet
          </p>
          <Link to="/products" className="btn btn-primary">
            Start Importing Products
          </Link>
        </div>
      )}
    </div>
  );
}
