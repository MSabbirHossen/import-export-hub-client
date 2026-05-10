import React, { useEffect, useState } from "react";

import { Link } from "react-router";

import { motion } from "framer-motion";

import {
  FaBoxOpen,
  FaStar,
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
            {imports.map((item) => (
              <motion.div
                key={item.id}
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
                    src={
                      item.productData?.image ||
                      DEFAULT_PRODUCT_IMAGE
                    }
                    alt={
                      item.productData?.name
                    }
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* BODY */}
                <div className="flex h-[420px] flex-col p-6">
                  {/* TITLE */}
                  <h2 className="line-clamp-2 text-2xl font-black">
                    {
                      item.productData?.name
                    }
                  </h2>

                  {/* META */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                      {
                        item.productData
                          ?.originCountry
                      }
                    </span>

                    <div className="flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-2 text-sm font-semibold text-yellow-700">
                      <FaStar />
                      {item.productData
                        ?.rating || 0}
                    </div>
                  </div>

                  {/* PRICE */}
                  <div className="mt-6">
                    <p className="text-sm text-slate-500">
                      Unit Price
                    </p>

                    <h3 className="text-2xl font-black text-blue-600">
                      $
                      {item.productData?.price?.toFixed(
                        2
                      )}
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
                        (item.productData
                          ?.price || 0) *
                        item.quantity
                      ).toFixed(2)}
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
                      to={`/product/${item.productId}`}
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
            ))}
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