import React, { useEffect, useState } from "react";

import { Link } from "react-router";

import { motion } from "framer-motion";

import {
  FaArrowRight,
  FaBoxOpen,
  FaEdit,
  FaDownload,
  FaPlus,
  FaTrash,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

import { useProducts } from "../hooks/useProducts";

import { downloadBlobFile, showError, showSuccess } from "../utils/helpers";

import { DEFAULT_PRODUCT_IMAGE } from "../utils/constants";

import { productAPI } from "../utils/api";

export default function MyExportsPage() {
  const { user } = useAuth();

  const { fetchExporterProducts, deleteProduct, updateProduct, loading } =
    useProducts();

  const [exports, setExports] = useState([]);
  const [loadingExports, setLoadingExports] = useState(true);

  const [editingId, setEditingId] = useState(null);

  const [editForm, setEditForm] = useState({});

  const editInputClass =
    "auth-input w-full rounded-2xl border border-base-300 bg-base-100 px-4 py-3 outline-none transition placeholder:text-base-content/40 focus:border-primary focus:ring-4 focus:ring-primary/10";

  // ======================================================
  // PAGE TITLE
  // ======================================================

  useEffect(() => {
    document.title = "My Exports | ImportHub";

    loadExports();
  }, []);

  // ======================================================
  // LOAD EXPORTS
  // ======================================================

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

  // ======================================================
  // EDIT
  // ======================================================

  const startEdit = (product) => {
    setEditingId(product._id);
    setEditForm({
      ...product,
      productName: product?.productName || product?.name || "",
      image: product?.images?.[0] || product?.image || "",
      unitPrice: product?.unitPrice ?? product?.price ?? "",
      currency: product?.currency || "USD",
      quantity: product?.quantity ?? product?.availableQuantity ?? 0,
      unit: product?.unit || "unit",
      category: product?.category || "",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleDownloadCsv = async () => {
    try {
      const response = await productAPI.exportMyProductsCsv();
      downloadBlobFile(response, "my-exports.csv");
      showSuccess("Exports CSV downloaded");
    } catch (error) {
      showError(error.response?.data?.message || error.message);
    }
  };

  const saveEdit = async () => {
    try {
      const { image, name, price, availableQuantity, ...rest } = editForm;

      await updateProduct(editingId, {
        ...rest,
        images: image ? [image] : [],
      });

      showSuccess("Product updated successfully");

      setEditingId(null);

      loadExports();
    } catch (error) {
      showError("Failed to update product");
    }
  };

  // ======================================================
  // DELETE
  // ======================================================

  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(productId);

      showSuccess("Product deleted successfully");

      loadExports();
    } catch (error) {
      showError("Failed to delete product");
    }
  };

  // ======================================================
  // FORM CHANGE
  // ======================================================

  const handleEditChange = (field, value) => {
    setEditForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // ======================================================
  // LOADING
  // ======================================================

  if (loadingExports) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-base-100">
        <span className="loading loading-spinner loading-lg text-blue-600"></span>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-base-100 text-base-content">
      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      <section className="border-b border-base-300 bg-base-100">
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            {/* LEFT */}
            <motion.div
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="max-w-2xl"
            >
              <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                Export Management Dashboard
              </p>

              <h1 className="text-5xl font-black leading-tight">
                Manage Your
                <span className="block text-primary">Global Exports</span>
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-base-content/70">
                Edit, manage, and track all your export products from one
                centralized dashboard.
              </p>
            </motion.div>

            {/* RIGHT */}
            <div className="flex flex-wrap gap-4">
              <div className="rounded-3xl border border-base-300 bg-base-200 px-6 py-5">
                <p className="text-sm text-base-content/60">Total Exports</p>

                <h3 className="mt-1 text-3xl font-black">{exports.length}</h3>
              </div>

              <button
                type="button"
                onClick={handleDownloadCsv}
                disabled={exports.length === 0}
                className="inline-flex items-center gap-2 rounded-2xl border border-base-300 px-6 py-4 font-semibold transition hover:bg-base-200 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FaDownload />
                Download CSV
              </button>

              <Link
                to="/add-export"
                className="
                  inline-flex items-center gap-2
                  rounded-2xl bg-base-content
                  px-6 py-4
                  font-semibold text-white
                  transition hover:opacity-90
                "
              >
                <FaPlus />
                Add Export
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* EXPORTS */}
      {/* ================================================= */}

      <section className="container mx-auto px-4 py-16">
        {exports.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {exports.map((product) => {
              const productName =
                product?.productName || product?.name || "Unnamed Product";
              const unitPrice = Number(
                product?.unitPrice ?? product?.price ?? 0,
              );
              const currency = product?.currency || "USD";
              const quantity =
                product?.quantity ?? product?.availableQuantity ?? 0;
              const category = product?.category || "Uncategorized";
              const imageSrc =
                product?.images?.[0] || product?.image || DEFAULT_PRODUCT_IMAGE;

              return (
                <motion.div
                  key={product._id}
                  whileHover={{ y: -4 }}
                  className="
                  overflow-hidden rounded-4xl
                  border border-base-300
                  bg-base-100
                  transition hover:shadow-2xl
                "
                >
                  {/* IMAGE */}
                  <div className="relative h-64 overflow-hidden bg-base-200">
                    <img
                      src={imageSrc}
                      alt={productName}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute right-4 top-4 rounded-full bg-base-100 px-4 py-2 text-sm font-semibold text-base-content shadow-lg">
                      Stock: {quantity}
                    </div>
                  </div>

                  {/* BODY */}
                  <div className="flex h-105 flex-col p-6">
                    {editingId === product._id ? (
                      /* ===================================== */
                      /* EDIT MODE */
                      /* ===================================== */
                      <div className="flex flex-1 flex-col gap-4">
                        <div>
                          <label
                            htmlFor={`edit-product-name-${product._id}`}
                            className="mb-2 block text-sm font-semibold text-base-content/70"
                          >
                            Product Name
                          </label>

                          <input
                            id={`edit-product-name-${product._id}`}
                            type="text"
                            value={editForm.productName || ""}
                            onChange={(e) =>
                              handleEditChange("productName", e.target.value)
                            }
                            placeholder="Product Name"
                            className={editInputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`edit-unit-price-${product._id}`}
                            className="mb-2 block text-sm font-semibold text-base-content/70"
                          >
                            Unit Price
                          </label>

                          <input
                            id={`edit-unit-price-${product._id}`}
                            type="number"
                            value={editForm.unitPrice || ""}
                            onChange={(e) =>
                              handleEditChange(
                                "unitPrice",
                                parseFloat(e.target.value),
                              )
                            }
                            placeholder="Unit Price"
                            className={editInputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`edit-currency-${product._id}`}
                            className="mb-2 block text-sm font-semibold text-base-content/70"
                          >
                            Currency
                          </label>

                          <input
                            id={`edit-currency-${product._id}`}
                            type="text"
                            value={editForm.currency || ""}
                            onChange={(e) =>
                              handleEditChange("currency", e.target.value)
                            }
                            placeholder="Currency"
                            className={editInputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`edit-quantity-${product._id}`}
                            className="mb-2 block text-sm font-semibold text-base-content/70"
                          >
                            Quantity
                          </label>

                          <input
                            id={`edit-quantity-${product._id}`}
                            type="number"
                            value={editForm.quantity || ""}
                            onChange={(e) =>
                              handleEditChange(
                                "quantity",
                                parseInt(e.target.value),
                              )
                            }
                            placeholder="Quantity"
                            className={editInputClass}
                          />
                        </div>

                        <div className="mt-auto flex gap-3">
                          <button
                            onClick={saveEdit}
                            disabled={loading}
                            className="btn btn-primary flex-1 rounded-2xl px-5 py-3 font-semibold"
                          >
                            Save Changes
                          </button>

                          <button
                            onClick={cancelEdit}
                            className="btn btn-outline rounded-2xl px-5 py-3 font-semibold"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* ===================================== */
                      /* DISPLAY MODE */
                      /* ===================================== */
                      <>
                        {/* COUNTRY */}
                        <div className="mb-4 flex items-center justify-between">
                          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                            {category}
                          </span>

                          <div className="rounded-full bg-base-200 px-3 py-2 text-sm font-semibold text-base-content/70">
                            Qty: {quantity}
                          </div>
                        </div>

                        {/* NAME */}
                        <h2 className="line-clamp-2 text-2xl font-black leading-snug">
                          {productName}
                        </h2>

                        {/* DESCRIPTION */}
                        <p className="mt-4 line-clamp-3 text-base-content/70">
                          {product.description ||
                            "Premium export product available for international trade."}
                        </p>

                        {/* PRICE */}
                        <div className="mt-6">
                          <p className="text-sm text-slate-500">Export Price</p>

                          <h3 className="mt-1 text-3xl font-black text-blue-600">
                            {unitPrice.toFixed(2)} {currency}
                          </h3>
                        </div>

                        {/* ACTIONS */}
                        <div className="mt-auto flex gap-3 pt-8">
                          <button
                            onClick={() => startEdit(product)}
                            className="
                            flex flex-1 items-center justify-center gap-2
                            rounded-2xl border border-slate-300
                            px-5 py-3
                            font-semibold
                            transition hover:bg-base-200
                          "
                          >
                            <FaEdit />
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(product._id)}
                            className="
                            flex items-center justify-center gap-2
                            rounded-2xl border border-red-200
                            px-5 py-3
                            font-semibold text-red-600
                            transition hover:bg-red-50
                          "
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="flex flex-col items-center justify-center rounded-4xl border border-base-300 bg-base-100 px-6 py-24 text-center">
            <div className="rounded-3xl bg-base-200 p-6">
              <FaBoxOpen className="text-5xl text-base-content/40" />
            </div>

            <h2 className="mt-8 text-3xl font-black">No Exports Yet</h2>

            <p className="mt-4 max-w-md text-base-content/60">
              Start growing your global trade business by adding your first
              export product.
            </p>

            <Link
              to="/add-export"
              className="
                mt-8 inline-flex items-center gap-2
                rounded-2xl bg-base-content
                px-6 py-4
                font-semibold text-white
                transition hover:opacity-90
              "
            >
              Add Your First Export
              <FaArrowRight />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
