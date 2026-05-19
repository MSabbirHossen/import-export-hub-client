import React, { useEffect, useState } from "react";

import { useParams, useNavigate, Link } from "react-router";

import { FaStar, FaArrowLeft } from "react-icons/fa";

import ImportModal from "../components/ImportModal";

import { useAuth } from "../context/AuthContext";
import { productAPI } from "../utils/api";
import { isImporter } from "../utils/roleUtils";

import { DEFAULT_PRODUCT_IMAGE } from "../utils/constants";

import { showError } from "../utils/helpers";

export default function ProductDetailsPage() {
  const { id } = useParams();

  const navigate = useNavigate();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const [importModalOpen, setImportModalOpen] = useState(false);
  const canImport = isImporter(user);

  // =========================================
  // FETCH PRODUCT
  // =========================================

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const response = await productAPI.getById(id);

        if (!response || !response.data) {
          showError("Product not found");

          navigate("/products");

          return;
        }

        const data = response.data;

        setProduct(data);

        document.title = `${data?.productName || data?.name || "Product"} | ImportHub`;
      } catch (err) {
        showError("Failed to load product");

        navigate("/products");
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
      <div className="flex min-h-screen items-center justify-center bg-base-100">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!product) return null;

  const productName =
    product?.productName || product?.name || "Unnamed Product";
  const unitPrice = Number(product?.unitPrice ?? product?.price ?? 0);
  const currency = product?.currency || "USD";
  const quantity = product?.quantity ?? product?.availableQuantity ?? 0;
  const category = product?.category || "Uncategorized";
  const imageSrc =
    product?.images?.[0] || product?.image || DEFAULT_PRODUCT_IMAGE;

  // =========================================
  // UI
  // =========================================

  return (
    <main className="min-h-screen bg-base-100 text-base-content">
      <div className="container mx-auto px-4 py-12">
        {/* BACK */}
        <Link
          to="/products"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-base-content/70 hover:text-primary"
        >
          <FaArrowLeft />
          Back to Products
        </Link>

        {/* GRID */}
        <div className="grid gap-10 lg:grid-cols-2">
          {/* LEFT: IMAGE */}
          <div className="overflow-hidden rounded-4xl border border-base-300 bg-base-100">
            <img
              src={imageSrc}
              alt={productName}
              loading="lazy"
              className="h-125 w-full object-cover"
            />
          </div>

          {/* RIGHT: DETAILS */}
          <div className="space-y-6">
            {/* TITLE */}
            <div>
              <h1 className="text-4xl font-black leading-tight">
                {productName}
              </h1>

              {/* RATING */}
              <div className="mt-3 flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={
                        i < Math.floor(product?.rating || 0)
                          ? ""
                          : "text-slate-300"
                      }
                    />
                  ))}
                </div>

                <span className="text-sm font-semibold text-slate-600">
                  {product?.rating || 0}/5
                </span>
              </div>
            </div>

            {/* PRICE CARD */}
            <div className="rounded-3xl border border-base-300 bg-base-100 p-6">
              <p className="text-sm text-base-content/60">Price</p>

              <p className="text-4xl font-black text-primary">
                {unitPrice.toFixed(2)} {currency}
              </p>
            </div>

            {/* STOCK */}
            <div className="rounded-3xl bg-base-200 p-5">
              <p className="text-sm text-base-content/60">Available Stock</p>

              <p className="text-2xl font-bold">{quantity}</p>

              {quantity === 0 && (
                <p className="mt-2 text-sm font-semibold text-error">
                  Out of stock
                </p>
              )}
            </div>

            {/* META */}
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                {category}
              </span>
            </div>

            {/* DESCRIPTION */}
            {product.description && (
              <div>
                <h3 className="mb-2 text-lg font-bold">Description</h3>

                <p className="leading-relaxed text-base-content/70">
                  {product.description}
                </p>
              </div>
            )}

            {/* ACTION PANEL */}
            <div className="sticky bottom-4 rounded-3xl border border-base-300 bg-base-100 p-6 shadow-xl">
              {canImport ? (
                <button
                  onClick={() => setImportModalOpen(true)}
                  disabled={quantity === 0}
                  className="btn btn-primary w-full rounded-2xl py-4 text-base font-semibold disabled:opacity-50"
                >
                  {quantity > 0 ? "Import This Product" : "Out of Stock"}
                </button>
              ) : (
                <div className="rounded-2xl border border-base-300 bg-base-200 p-4 text-sm text-base-content/70">
                  Import actions are available to importer accounts only.
                </div>
              )}

              <button
                onClick={() => navigate("/products")}
                className="btn btn-outline mt-3 w-full rounded-2xl py-3 text-base font-semibold"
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
        onClose={() => setImportModalOpen(false)}
        onSuccess={(qty) =>
          setProduct((prev) => ({
            ...prev,
            availableQuantity: Math.max(
              0,
              Number(prev?.availableQuantity ?? prev?.quantity ?? 0) -
                Number(qty || 0),
            ),
          }))
        }
      />
    </main>
  );
}
