import React, { useState, useEffect, useRef } from "react";

import { useImports } from "../hooks/useImports";

import { useProducts } from "../hooks/useProducts";

import { useAuth } from "../context/AuthContext";

import { showSuccess, showError } from "../utils/helpers";

export default function ImportModal({ product, isOpen, onClose, onSuccess }) {
  const { user } = useAuth();

  const { addImport } = useImports();

  const { updateAvailableQuantity } = useProducts();

  const [quantity, setQuantity] = useState(1);

  const [loading, setLoading] = useState(false);

  const qtyRef = useRef(null);

  // =====================================
  // RESET ON OPEN
  // =====================================

  useEffect(() => {
    if (isOpen) setQuantity(1);
  }, [isOpen]);

  // Focus management and Escape key handling
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKey);

    // Focus the quantity input when modal opens
    setTimeout(() => {
      if (qtyRef.current) qtyRef.current.focus();
    }, 50);

    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  // =====================================
  // HANDLE QUANTITY
  // =====================================

  const handleQty = (e) => {
    let val = Number.parseInt(e.target.value, 10);

    if (!Number.isFinite(val)) {
      val = 1;
    }

    const max = Number(product?.availableQuantity ?? product?.quantity ?? 0);

    if (val > max) val = max;

    if (val < 1) val = 1;

    setQuantity(val);
  };

  // =====================================
  // IMPORT ACTION
  // =====================================

  const handleImport = async (e) => {
    e.preventDefault();

    if (!user) {
      showError("Login required");
      return;
    }

    const availableQuantity = Number(
      product?.availableQuantity ?? product?.quantity ?? 0,
    );

    if (quantity > availableQuantity) {
      showError("Invalid quantity");
      return;
    }

    try {
      setLoading(true);

      await addImport(user.uid, product?._id, { ...product, quantity });

      await updateAvailableQuantity?.(product?._id, quantity);

      showSuccess("Import successful");

      onClose();

      onSuccess?.(quantity);
    } catch (err) {
      showError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // HIDE MODAL
  // =====================================

  if (!isOpen || !product) return null;

  const productName =
    product?.productName || product?.name || "Unnamed Product";
  const unitPrice = Number(product?.unitPrice ?? product?.price ?? 0);
  const currency = product?.currency || "USD";
  const availableQuantity = Number(
    product?.availableQuantity ?? product?.quantity ?? 0,
  );

  const total = unitPrice * quantity;

  const inputClass =
    "auth-input mt-2 w-full rounded-2xl border border-base-300 bg-base-100 px-4 py-3 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-modal-title"
    >
      {/* MODAL CARD */}
      <div
        className="w-full max-w-md rounded-3xl border border-base-300 bg-base-100 shadow-2xl"
        tabIndex={-1}
      >
        {/* HEADER */}
        <div className="border-b border-base-300 p-6">
          <h2 id="import-modal-title" className="text-xl font-black">
            Import Product
          </h2>

          <p className="mt-1 text-sm text-base-content/60">
            Confirm quantity and proceed with import
          </p>
        </div>

        {/* BODY */}
        <form onSubmit={handleImport} className="space-y-6 p-6">
          {/* PRODUCT INFO */}
          <div className="rounded-2xl bg-base-200 p-4">
            <p className="text-sm text-base-content/60">Product</p>

            <p className="font-bold">{productName}</p>

            <p className="mt-1 text-sm text-base-content/60">
              {unitPrice.toFixed(2)} {currency} per {product?.unit || "unit"}
            </p>
          </div>

          {/* QUANTITY */}
          <div>
            <label
              htmlFor="import-quantity"
              className="text-sm font-semibold text-base-content"
            >
              Quantity
            </label>

            <input
              id="import-quantity"
              type="number"
              min="1"
              max={availableQuantity}
              value={quantity}
              onChange={handleQty}
              ref={qtyRef}
              className={inputClass}
            />

            <p className="mt-2 text-xs text-base-content/60">
              Available: {availableQuantity}
            </p>

            {availableQuantity === 0 && (
              <p className="mt-2 text-sm font-semibold text-error">
                Out of Stock
              </p>
            )}
          </div>

          {/* SUMMARY */}
          <div className="rounded-2xl border border-base-300 p-4">
            <p className="text-sm text-base-content/60">Order Summary</p>

            <div className="mt-3 flex justify-between text-sm">
              <span>Subtotal</span>
              <span>
                {unitPrice.toFixed(2)} {currency}
              </span>
            </div>

            <div className="mt-2 flex justify-between text-sm">
              <span>Quantity</span>
              <span>{quantity}</span>
            </div>

            <div className="mt-4 flex justify-between border-t pt-3 text-lg font-black">
              <span>Total</span>
              <span className="text-primary">
                {total.toFixed(2)} {currency}
              </span>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-outline flex-1 rounded-2xl py-3 font-semibold"
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                loading ||
                availableQuantity === 0 ||
                quantity > availableQuantity
              }
              className="btn btn-primary flex-1 rounded-2xl py-3 font-semibold disabled:opacity-50"
            >
              {loading
                ? "Processing..."
                : availableQuantity === 0
                  ? "Out of Stock"
                  : quantity > availableQuantity
                    ? "Insufficient Quantity"
                    : "Confirm Import"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
