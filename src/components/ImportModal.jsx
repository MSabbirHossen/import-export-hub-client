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

      onSuccess?.();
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-modal-title"
    >
      {/* MODAL CARD */}
      <div
        className="w-full max-w-md rounded-3xl bg-white shadow-2xl"
        tabIndex={-1}
      >
        {/* HEADER */}
        <div className="border-b border-slate-200 p-6">
          <h2 className="text-xl font-black">Import Product</h2>

          <p className="mt-1 text-sm text-slate-500">
            Confirm quantity and proceed with import
          </p>
        </div>

        {/* BODY */}
        <form onSubmit={handleImport} className="space-y-6 p-6">
          {/* PRODUCT INFO */}
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Product</p>

            <p className="font-bold">{productName}</p>

            <p className="mt-1 text-sm text-slate-500">
              {unitPrice.toFixed(2)} {currency} per {product?.unit || "unit"}
            </p>
          </div>

          {/* QUANTITY */}
          <div>
            <label className="text-sm font-semibold text-slate-700">
              Quantity
            </label>

            <input
              type="number"
              min="1"
              max={availableQuantity}
              value={quantity}
              onChange={handleQty}
              ref={qtyRef}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />

            <p className="mt-2 text-xs text-slate-500">
              Available: {availableQuantity}
            </p>
          </div>

          {/* SUMMARY */}
          <div className="rounded-2xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">Order Summary</p>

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

            <div className="mt-4 border-t pt-3 flex justify-between text-lg font-black">
              <span>Total</span>
              <span className="text-blue-600">
                {total.toFixed(2)} {currency}
              </span>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-2xl border border-slate-200 py-3 font-semibold text-slate-600 hover:bg-slate-100"
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading || quantity > availableQuantity}
              className="flex-1 rounded-2xl bg-slate-900 py-3 font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
            >
              {loading ? "Processing..." : "Confirm Import"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
