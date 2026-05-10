import React, { useEffect, useState } from "react";

import { useParams, useNavigate, Link } from "react-router";

import { doc, getDoc } from "firebase/firestore";

import { db } from "../config/firebase";

import { FaStar, FaArrowLeft } from "react-icons/fa";

import ImportModal from "../components/ImportModal";

import { DEFAULT_PRODUCT_IMAGE } from "../utils/constants";

import { showError } from "../utils/helpers";

export default function ProductDetailsPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const [importModalOpen, setImportModalOpen] =
    useState(false);

  // =========================================
  // FETCH PRODUCT
  // =========================================

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const docRef = doc(db, "products", id);

        const snap = await getDoc(docRef);

        if (!snap.exists()) {
          showError("Product not found");

          navigate("/products");

          return;
        }

        const data = {
          id: snap.id,
          ...snap.data(),
        };

        setProduct(data);

        document.title = `${data.name} | ImportHub`;
      } catch (err) {
        showError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <span className="loading loading-spinner loading-lg text-blue-600"></span>
      </div>
    );
  }

  if (!product) return null;

  // =========================================
  // UI
  // =========================================

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="container mx-auto px-4 py-12">
        {/* BACK */}
        <Link
          to="/products"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600"
        >
          <FaArrowLeft />
          Back to Products
        </Link>

        {/* GRID */}
        <div className="grid gap-10 lg:grid-cols-2">
          {/* LEFT: IMAGE */}
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white">
            <img
              src={
                product.image ||
                DEFAULT_PRODUCT_IMAGE
              }
              alt={product.name}
              className="h-[500px] w-full object-cover"
            />
          </div>

          {/* RIGHT: DETAILS */}
          <div className="space-y-6">
            {/* TITLE */}
            <div>
              <h1 className="text-4xl font-black leading-tight">
                {product.name}
              </h1>

              {/* RATING */}
              <div className="mt-3 flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={
                        i <
                        Math.floor(
                          product.rating || 0
                        )
                          ? ""
                          : "text-slate-300"
                      }
                    />
                  ))}
                </div>

                <span className="text-sm font-semibold text-slate-600">
                  {product.rating || 0}/5
                </span>
              </div>
            </div>

            {/* PRICE CARD */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <p className="text-sm text-slate-500">
                Price
              </p>

              <p className="text-4xl font-black text-blue-600">
                $
                {product.price?.toFixed(2) ||
                  "0.00"}
              </p>
            </div>

            {/* STOCK */}
            <div className="rounded-3xl bg-slate-100 p-5">
              <p className="text-sm text-slate-500">
                Available Stock
              </p>

              <p className="text-2xl font-bold">
                {product.availableQuantity}
              </p>

              {product.availableQuantity === 0 && (
                <p className="mt-2 text-sm font-semibold text-red-500">
                  Out of stock
                </p>
              )}
            </div>

            {/* META */}
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                {product.originCountry}
              </span>
            </div>

            {/* DESCRIPTION */}
            {product.description && (
              <div>
                <h3 className="mb-2 text-lg font-bold">
                  Description
                </h3>

                <p className="leading-relaxed text-slate-600">
                  {product.description}
                </p>
              </div>
            )}

            {/* ACTION PANEL */}
            <div className="sticky bottom-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
              <button
                onClick={() =>
                  setImportModalOpen(true)
                }
                disabled={
                  product.availableQuantity ===
                  0
                }
                className="w-full rounded-2xl bg-slate-900 py-4 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
              >
                {product.availableQuantity > 0
                  ? "Import This Product"
                  : "Out of Stock"}
              </button>

              <button
                onClick={() =>
                  navigate("/products")
                }
                className="mt-3 w-full rounded-2xl border border-slate-200 py-3 font-semibold text-slate-700 hover:bg-slate-100"
              >
                Browse More Products
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      <ImportModal
        product={product}
        isOpen={importModalOpen}
        onClose={() =>
          setImportModalOpen(false)
        }
        onSuccess={() =>
          window.location.reload()
        }
      />
    </main>
  );
}