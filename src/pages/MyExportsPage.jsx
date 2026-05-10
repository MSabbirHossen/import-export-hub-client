// My Exports page - shows products added by current user with edit/delete options
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useProducts } from "../hooks/useProducts";
import { showSuccess, showError } from "../utils/helpers";
import { FaStar, FaEdit, FaTrash } from "react-icons/fa";
import { DEFAULT_PRODUCT_IMAGE } from "../utils/constants";
import { COUNTRIES } from "../utils/constants";

export default function MyExportsPage() {
  const { user } = useAuth();
  const { fetchExporterProducts, deleteProduct, updateProduct, loading } =
    useProducts();
  const [exports, setExports] = useState([]);
  const [loadingExports, setLoadingExports] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    document.title = "My Exports - Import Export Hub";
    loadExports();
  }, []);

  const loadExports = async () => {
    try {
      setLoadingExports(true);
      if (user?.uid) {
        const data = await fetchExporterProducts(user.uid);
        setExports(data || []);
      }
    } catch (error) {
      showError("Failed to load exports");
    } finally {
      setLoadingExports(false);
    }
  };

  // Start editing a product
  const startEdit = (product) => {
    setEditingId(product.id);
    setEditForm(product);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  // Save edited product
  const saveEdit = async () => {
    try {
      await updateProduct(editingId, editForm);
      showSuccess("Product updated successfully");
      setEditingId(null);
      loadExports();
    } catch (error) {
      showError("Failed to update product: " + error.message);
    }
  };

  // Delete product
  const handleDelete = async (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct(productId);
        showSuccess("Product deleted successfully");
        loadExports();
      } catch (error) {
        showError("Failed to delete product: " + error.message);
      }
    }
  };

  // Handle form change for editing
  const handleEditChange = (field, value) => {
    setEditForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  if (loadingExports) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-4xl font-bold mb-2">My Exports</h1>
          <p className="text-gray-600">Manage your exported products</p>
        </div>
        <Link to="/add-export" className="btn btn-primary">
          Add New Export
        </Link>
      </div>

      {/* Exports Grid */}
      {exports.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exports.map((product) => (
            <div key={product.id} className="card bg-base-100 shadow-md">
              {/* Product Image */}
              <figure className="h-48 overflow-hidden bg-gray-200">
                <img
                  src={product.image || DEFAULT_PRODUCT_IMAGE}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </figure>

              {/* Card Body */}
              <div className="card-body p-4">
                {editingId === product.id ? (
                  // Edit Mode
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => handleEditChange("name", e.target.value)}
                      className="input input-bordered input-sm w-full"
                      placeholder="Product name"
                    />
                    <input
                      type="number"
                      value={editForm.price}
                      onChange={(e) =>
                        handleEditChange("price", parseFloat(e.target.value))
                      }
                      className="input input-bordered input-sm w-full"
                      placeholder="Price"
                      step="0.01"
                    />
                    <input
                      type="number"
                      value={editForm.rating}
                      onChange={(e) =>
                        handleEditChange("rating", parseFloat(e.target.value))
                      }
                      className="input input-bordered input-sm w-full"
                      placeholder="Rating"
                      min="0"
                      max="5"
                    />
                    <input
                      type="number"
                      value={editForm.availableQuantity}
                      onChange={(e) =>
                        handleEditChange(
                          "availableQuantity",
                          parseInt(e.target.value),
                        )
                      }
                      className="input input-bordered input-sm w-full"
                      placeholder="Available Quantity"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={saveEdit}
                        className="btn btn-sm btn-success flex-1"
                        disabled={loading}
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="btn btn-sm btn-ghost flex-1"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  // Display Mode
                  <>
                    <h2 className="card-title text-lg line-clamp-2">
                      {product.name}
                    </h2>

                    <div className="flex justify-between items-center text-sm mb-2">
                      <span className="badge badge-outline">
                        {product.originCountry}
                      </span>
                      <div className="flex items-center gap-1">
                        <FaStar className="text-yellow-400" />
                        <span>{product.rating || 0}</span>
                      </div>
                    </div>

                    <div className="flex justify-between mb-4">
                      <span className="text-lg font-bold text-primary">
                        ${product.price?.toFixed(2)}
                      </span>
                      <span className="badge badge-info">
                        Stock: {product.availableQuantity}
                      </span>
                    </div>

                    <div className="card-actions justify-between">
                      <button
                        onClick={() => startEdit(product)}
                        className="btn btn-sm btn-outline btn-warning gap-1"
                      >
                        <FaEdit /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="btn btn-sm btn-outline btn-error gap-1"
                      >
                        <FaTrash /> Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">
            You haven't added any exports yet
          </p>
          <Link to="/add-export" className="btn btn-primary">
            Add Your First Export
          </Link>
        </div>
      )}
    </div>
  );
}
