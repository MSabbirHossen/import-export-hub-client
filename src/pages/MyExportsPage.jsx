import React, { useEffect, useState } from "react";

import { Link } from "react-router";

import { motion } from "framer-motion";

import {
  FaArrowRight,
  FaBoxOpen,
  FaEdit,
  FaPlus,
  FaStar,
  FaTrash,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

import { useProducts } from "../hooks/useProducts";

import {
  showError,
  showSuccess,
} from "../utils/helpers";

import {
  DEFAULT_PRODUCT_IMAGE,
} from "../utils/constants";

export default function MyExportsPage() {
  const { user } = useAuth();

  const {
    fetchExporterProducts,
    deleteProduct,
    updateProduct,
    loading,
  } = useProducts();

  const [exports, setExports] = useState([]);
  const [loadingExports, setLoadingExports] =
    useState(true);

  const [editingId, setEditingId] =
    useState(null);

  const [editForm, setEditForm] = useState(
    {}
  );

  // ======================================================
  // PAGE TITLE
  // ======================================================

  useEffect(() => {
    document.title =
      "My Exports | ImportHub";

    loadExports();
  }, []);

  // ======================================================
  // LOAD EXPORTS
  // ======================================================

  const loadExports = async () => {
    try {
      setLoadingExports(true);

      if (user?.uid) {
        const data =
          await fetchExporterProducts(
            user.uid
          );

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
    setEditingId(product.id);
    setEditForm(product);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = async () => {
    try {
      await updateProduct(
        editingId,
        editForm
      );

      showSuccess(
        "Product updated successfully"
      );

      setEditingId(null);

      loadExports();
    } catch (error) {
      showError(
        "Failed to update product"
      );
    }
  };

  // ======================================================
  // DELETE
  // ======================================================

  const handleDelete = async (
    productId
  ) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(productId);

      showSuccess(
        "Product deleted successfully"
      );

      loadExports();
    } catch (error) {
      showError(
        "Failed to delete product"
      );
    }
  };

  // ======================================================
  // FORM CHANGE
  // ======================================================

  const handleEditChange = (
    field,
    value
  ) => {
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
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <span className="loading loading-spinner loading-lg text-blue-600"></span>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      <section className="border-b border-slate-200 bg-white">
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
              <p className="mb-4 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                Export Management Dashboard
              </p>

              <h1 className="text-5xl font-black leading-tight">
                Manage Your
                <span className="block text-blue-600">
                  Global Exports
                </span>
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Edit, manage, and track all your
                export products from one
                centralized dashboard.
              </p>
            </motion.div>

            {/* RIGHT */}
            <div className="flex flex-wrap gap-4">
              <div className="rounded-3xl border border-slate-200 bg-slate-100 px-6 py-5">
                <p className="text-sm text-slate-500">
                  Total Exports
                </p>

                <h3 className="mt-1 text-3xl font-black">
                  {exports.length}
                </h3>
              </div>

              <Link
                to="/add-export"
                className="
                  inline-flex items-center gap-2
                  rounded-2xl bg-slate-900
                  px-6 py-4
                  font-semibold text-white
                  transition hover:bg-slate-800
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
            {exports.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -4 }}
                className="
                  overflow-hidden rounded-[2rem]
                  border border-slate-200
                  bg-white
                  transition hover:shadow-2xl
                "
              >
                {/* IMAGE */}
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  <img
                    src={
                      product.image ||
                      DEFAULT_PRODUCT_IMAGE
                    }
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute right-4 top-4 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-lg">
                    Stock:{" "}
                    {
                      product.availableQuantity
                    }
                  </div>
                </div>

                {/* BODY */}
                <div className="flex h-[420px] flex-col p-6">
                  {editingId ===
                  product.id ? (
                    /* ===================================== */
                    /* EDIT MODE */
                    /* ===================================== */
                    <div className="flex flex-1 flex-col gap-4">
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) =>
                          handleEditChange(
                            "name",
                            e.target.value
                          )
                        }
                        placeholder="Product Name"
                        className="
                          rounded-2xl border border-slate-300
                          px-4 py-3 outline-none
                          focus:border-blue-500
                          focus:ring-4 focus:ring-blue-100
                        "
                      />

                      <input
                        type="number"
                        value={editForm.price}
                        onChange={(e) =>
                          handleEditChange(
                            "price",
                            parseFloat(
                              e.target.value
                            )
                          )
                        }
                        placeholder="Price"
                        className="
                          rounded-2xl border border-slate-300
                          px-4 py-3 outline-none
                          focus:border-blue-500
                          focus:ring-4 focus:ring-blue-100
                        "
                      />

                      <input
                        type="number"
                        value={editForm.rating}
                        onChange={(e) =>
                          handleEditChange(
                            "rating",
                            parseFloat(
                              e.target.value
                            )
                          )
                        }
                        placeholder="Rating"
                        min="0"
                        max="5"
                        className="
                          rounded-2xl border border-slate-300
                          px-4 py-3 outline-none
                          focus:border-blue-500
                          focus:ring-4 focus:ring-blue-100
                        "
                      />

                      <input
                        type="number"
                        value={
                          editForm.availableQuantity
                        }
                        onChange={(e) =>
                          handleEditChange(
                            "availableQuantity",
                            parseInt(
                              e.target.value
                            )
                          )
                        }
                        placeholder="Available Quantity"
                        className="
                          rounded-2xl border border-slate-300
                          px-4 py-3 outline-none
                          focus:border-blue-500
                          focus:ring-4 focus:ring-blue-100
                        "
                      />

                      <div className="mt-auto flex gap-3">
                        <button
                          onClick={saveEdit}
                          disabled={loading}
                          className="
                            flex-1 rounded-2xl
                            bg-slate-900 px-5 py-3
                            font-semibold text-white
                            transition hover:bg-slate-800
                          "
                        >
                          Save Changes
                        </button>

                        <button
                          onClick={cancelEdit}
                          className="
                            rounded-2xl border
                            border-slate-300
                            px-5 py-3
                            font-semibold
                            transition hover:bg-slate-100
                          "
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
                          {
                            product.originCountry
                          }
                        </span>

                        <div className="flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-2 text-sm font-semibold text-yellow-700">
                          <FaStar />
                          {product.rating || 0}
                        </div>
                      </div>

                      {/* NAME */}
                      <h2 className="line-clamp-2 text-2xl font-black leading-snug">
                        {product.name}
                      </h2>

                      {/* DESCRIPTION */}
                      <p className="mt-4 line-clamp-3 text-slate-600">
                        {product.description ||
                          "Premium export product available for international trade."}
                      </p>

                      {/* PRICE */}
                      <div className="mt-6">
                        <p className="text-sm text-slate-500">
                          Export Price
                        </p>

                        <h3 className="mt-1 text-3xl font-black text-blue-600">
                          $
                          {product.price?.toFixed(
                            2
                          )}
                        </h3>
                      </div>

                      {/* ACTIONS */}
                      <div className="mt-auto flex gap-3 pt-8">
                        <button
                          onClick={() =>
                            startEdit(product)
                          }
                          className="
                            flex flex-1 items-center justify-center gap-2
                            rounded-2xl border border-slate-300
                            px-5 py-3
                            font-semibold
                            transition hover:bg-slate-100
                          "
                        >
                          <FaEdit />
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(
                              product.id
                            )
                          }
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
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="flex flex-col items-center justify-center rounded-[2rem] border border-slate-200 bg-white px-6 py-24 text-center">
            <div className="rounded-3xl bg-slate-100 p-6">
              <FaBoxOpen className="text-5xl text-slate-400" />
            </div>

            <h2 className="mt-8 text-3xl font-black">
              No Exports Yet
            </h2>

            <p className="mt-4 max-w-md text-slate-500">
              Start growing your global trade
              business by adding your first
              export product.
            </p>

            <Link
              to="/add-export"
              className="
                mt-8 inline-flex items-center gap-2
                rounded-2xl bg-slate-900
                px-6 py-4
                font-semibold text-white
                transition hover:bg-slate-800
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