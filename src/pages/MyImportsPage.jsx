import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { FaArrowRight, FaBoxOpen, FaDownload, FaTrash } from "react-icons/fa";

import { useAuth } from "../context/AuthContext";
import { useImports } from "../hooks/useImports";
import { downloadBlobFile, showError, showSuccess } from "../utils/helpers";
import { DEFAULT_PRODUCT_IMAGE } from "../utils/constants";
import { analyticsAPI } from "../utils/api";

export default function MyImportsPage() {
  const { user } = useAuth();
  const { imports, fetchAllUserImports, removeImport, loading } = useImports();
  const [loadingImports, setLoadingImports] = useState(true);

  useEffect(() => {
    document.title = "My Imports | ImportHub";
  }, []);

  useEffect(() => {
    const loadImports = async () => {
      try {
        setLoadingImports(true);
        await fetchAllUserImports();
      } catch (error) {
        showError("Failed to load imports");
      } finally {
        setLoadingImports(false);
      }
    };

    if (user?.uid) {
      loadImports();
    }
  }, [fetchAllUserImports, user?.uid]);

  const handleDownloadCsv = async () => {
    try {
      const response = await analyticsAPI.exportMyImportsCsv();
      downloadBlobFile(response, "my-imports.csv");
      showSuccess("Imports CSV downloaded");
    } catch (error) {
      showError(error.response?.data?.message || error.message);
    }
  };

  const handleRemove = async (id) => {
    const ok = window.confirm("Remove this import?");

    if (!ok) return;

    try {
      await removeImport(id);
      showSuccess("Import removed successfully");
    } catch (error) {
      showError(error.message);
    }
  };

  if (loadingImports) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-base-100">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-base-100 text-base-content">
      <section className="border-b border-base-300 bg-base-100">
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl"
            >
              <p className="mb-4 inline-flex rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                Import Tracking Dashboard
              </p>

              <h1 className="text-5xl font-black leading-tight">
                My Import
                <span className="block text-primary">History</span>
              </h1>

              <p className="mt-6 text-lg text-base-content/70">
                Track all products you've imported, monitor costs, and manage
                your global purchases.
              </p>
            </motion.div>

            <button
              type="button"
              onClick={handleDownloadCsv}
              disabled={imports.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-base-content px-6 py-4 font-semibold text-base-100 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FaDownload />
              Download CSV
            </button>
          </div>
        </div>
      </section>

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
                product?.unitPrice ?? item?.productPrice ?? product?.price ?? 0,
              );
              const currency = product?.currency || item?.currency || "USD";
              const category =
                product?.category || item?.category || "Uncategorized";
              const imageSrc =
                product?.images?.[0] || product?.image || DEFAULT_PRODUCT_IMAGE;
              const productId =
                typeof item?.productId === "object"
                  ? item.productId?._id
                  : item?.productId;
              const quantity = item?.quantity || 0;
              const totalCost = Number(
                item?.totalPrice ?? unitPrice * quantity,
              );
              const createdAt = item?.createdAt
                ? new Date(item.createdAt)
                : new Date();

              return (
                <motion.div
                  key={item?._id || item?.id}
                  whileHover={{ y: -5 }}
                  className="overflow-hidden rounded-4xl border border-base-300 bg-base-100 transition hover:shadow-2xl"
                >
                  <div className="h-64 overflow-hidden bg-base-200">
                    <img
                      src={imageSrc}
                      alt={productName}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex h-105 flex-col p-6">
                    <h2 className="line-clamp-2 text-2xl font-black">
                      {productName}
                    </h2>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                        {category}
                      </span>

                      <div className="rounded-full bg-base-200 px-3 py-2 text-sm font-semibold text-base-content/70">
                        Qty: {quantity}
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="text-sm text-base-content/60">Unit Price</p>

                      <h3 className="text-2xl font-black text-primary">
                        {unitPrice.toFixed(2)} {currency}
                      </h3>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-2xl bg-base-200 p-4">
                      <span className="text-sm font-medium text-base-content/70">
                        Quantity
                      </span>

                      <span className="font-bold">{quantity}</span>
                    </div>

                    <div className="mt-4 rounded-2xl border border-base-300 p-4">
                      <p className="text-sm text-base-content/60">Total Cost</p>

                      <p className="text-xl font-black">
                        {totalCost.toFixed(2)} {currency}
                      </p>
                    </div>

                    <p className="mt-4 text-xs text-base-content/60">
                      Imported on {createdAt.toLocaleDateString()}
                    </p>

                    <div className="mt-auto flex gap-3 pt-6">
                      <Link
                        to={`/product/${productId || ""}`}
                        className="flex-1 rounded-2xl bg-primary px-5 py-3 text-center font-semibold text-primary-content transition hover:bg-primary/90"
                      >
                        View Product
                      </Link>

                      <button
                        onClick={() => handleRemove(item._id)}
                        disabled={loading || !item?._id}
                        className="rounded-2xl border border-error/25 px-5 py-3 font-semibold text-error transition hover:bg-error/10 disabled:opacity-50"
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
          <div className="flex flex-col items-center justify-center rounded-4xl border border-base-300 bg-base-100 px-6 py-24 text-center">
            <div className="rounded-3xl bg-base-200 p-6">
              <FaBoxOpen className="text-5xl text-base-content/40" />
            </div>

            <h2 className="mt-8 text-3xl font-black">No Imports Yet</h2>

            <p className="mt-4 max-w-md text-base-content/60">
              Start importing products from global sellers and track your
              purchases here.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-4 font-semibold text-primary-content transition hover:bg-primary/90"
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
