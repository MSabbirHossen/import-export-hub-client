import React, { useEffect, useState } from "react";

import { Link } from "react-router";

import { motion } from "framer-motion";

import {
  FaBoxOpen,
  FaTrash,
  FaArrowRight,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

import { useImports } from "../hooks/useImports";

import {
  showSuccess,
  showError,
} from "../utils/helpers";

import { DEFAULT_PRODUCT_IMAGE } from "../utils/constants";

export default function MyImportsPage() {
  const { user } = useAuth();

  const {
    imports,
    fetchUserImports,
    removeImport,
    loading,
  } = useImports();

  const [loadingImports, setLoadingImports] =
    useState(true);

  // =========================================
  // PAGE TITLE
  // =========================================

  useEffect(() => {
    document.title =
      "My Imports | ImportHub";

    loadImports();
  }, []);

  // =========================================
  // LOAD IMPORTS
  // =========================================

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

  // =========================================
  // REMOVE IMPORT
  // =========================================

  const handleRemove = async (id) => {
    const ok = window.confirm(
      "Remove this import?"
    );

    if (!ok) return;

    try {
      await removeImport(id);

      showSuccess(
        "Import removed successfully"
      );
    } catch (error) {
      showError(error.message);
    }
  };

  // =========================================
  // LOADING
  // =========================================

  if (loadingImports) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <span className="loading loading-spinner loading-lg text-blue-600"></span>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* ===================================== */}
      {/* HEADER */}
      {/* ===================================== */}

      <section className="border-b border-slate-200 bg-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl">
            <motion.div
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
            >
              <p className="mb-4 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                Import Tracking Dashboard
              </p>

              <h1 className="text-5xl font-black leading-tight">
                My Import
                <span className="block text-blue-600">
                  History
                </span>
              </h1>

              <p className="mt-6 text-lg text-slate-600">
                Track all products you’ve
                imported, monitor costs, and
                manage your global purchases.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================================== */}
      {/* IMPORTS GRID */}
      {/* ===================================== */}

      <section className="container mx-auto px-4 py-16">
        {imports.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {imports.map((item) => {
              const product =
                item?.productData ||
                (typeof item?.productId === "object" ? item.productId : {});
              const productName =
                product?.productName ||
                item?.productName ||
                product?.name ||
                "Unnamed Product";
              const unitPrice = Number(
                product?.unitPrice ??
                  item?.productPrice ??
                  product?.price ??
                  0
              );
              const currency = product?.currency || item?.currency || "USD";
              const category =
                product?.category || item?.category || "Uncategorized";
              const imageSrc =
                product?.images?.[0] ||
                product?.image ||
                DEFAULT_PRODUCT_IMAGE;
              const productId =
                typeof item?.productId === "object"
                  ? item.productId?._id
                  : item?.productId;

              return (
              <motion.div
                key={item?._id || item?.id}
                whileHover={{ y: -5 }}
                className="
                  overflow-hidden rounded-[2rem]
                  border border-slate-200 bg-white
                  transition hover:shadow-2xl
                "
              >
                {/* IMAGE */}
                <div className="h-64 overflow-hidden bg-slate-100">
                  <img
                    src={imageSrc}
                    alt={productName}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* BODY */}
                <div className="flex h-[420px] flex-col p-6">
                  {/* TITLE */}
                  <h2 className="line-clamp-2 text-2xl font-black">
                    {productName}
                  </h2>

                  {/* META */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                      {category}
                    </span>

                    <div className="rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">
                      Qty:{" "}
                      {item?.quantity || 0}
                    </div>
                  </div>

                  {/* PRICE */}
                  <div className="mt-6">
                    <p className="text-sm text-slate-500">
                      Unit Price
                    </p>

                    <h3 className="text-2xl font-black text-blue-600">
                      {unitPrice.toFixed(2)} {currency}
                    </h3>
                  </div>

                  {/* QUANTITY */}
                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-100 p-4">
                    <span className="text-sm font-medium text-slate-600">
                      Quantity
                    </span>

                    <span className="font-bold">
                      {item.quantity}
                    </span>
                  </div>

                  {/* TOTAL */}
                  <div className="mt-4 rounded-2xl border border-slate-200 p-4">
                    <p className="text-sm text-slate-500">
                      Total Cost
                    </p>

                    <p className="text-xl font-black">
                      $
                      {(
                        unitPrice *
                        (item?.quantity || 0)
                      ).toFixed(2)}
                      {" "}
                      {currency}
                    </p>
                  </div>

                  {/* DATE */}
                  <p className="mt-4 text-xs text-slate-500">
                    Imported on{" "}
                    {new Date(
                      item.createdAt?.toDate?.() ||
                        new Date()
                    ).toLocaleDateString()}
                  </p>

                  {/* ACTIONS */}
                  <div className="mt-auto flex gap-3 pt-6">
                    <Link
                      to={`/product/${productId || ""}`}
                      className="
                        flex-1 rounded-2xl
                        bg-slate-900 px-5 py-3
                        text-center font-semibold text-white
                        transition hover:bg-slate-800
                      "
                    >
                      View Product
                    </Link>

                    <button
                      onClick={() =>
                        handleRemove(item.id)
                      }
                      disabled={loading}
                      className="
                        rounded-2xl border border-red-200
                        px-5 py-3 font-semibold text-red-600
                        transition hover:bg-red-50
                      "
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="flex flex-col items-center justify-center rounded-[2rem] border border-slate-200 bg-white px-6 py-24 text-center">
            <div className="rounded-3xl bg-slate-100 p-6">
              <FaBoxOpen className="text-5xl text-slate-400" />
            </div>

            <h2 className="mt-8 text-3xl font-black">
              No Imports Yet
            </h2>

            <p className="mt-4 max-w-md text-slate-500">
              Start importing products from
              global sellers and track your
              purchases here.
            </p>

            <Link
              to="/products"
              className="
                mt-8 inline-flex items-center gap-2
                rounded-2xl bg-slate-900 px-6 py-4
                font-semibold text-white
                transition hover:bg-slate-800
              "
            >
              Browse Products
              <FaArrowRight />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
