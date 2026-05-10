import React, { useState, useEffect } from "react";

import { useImports } from "../hooks/useImports";

import { useProducts } from "../hooks/useProducts";

import { useAuth } from "../context/AuthContext";

import { showSuccess, showError } from "../utils/helpers";

export default function ImportModal({
  product,
  isOpen,
  onClose,
  onSuccess,
}) {
  const { user } = useAuth();

  const { addImport } = useImports();

  const { updateAvailableQuantity } =
    useProducts();

  const [quantity, setQuantity] =
    useState(1);

  const [loading, setLoading] =
    useState(false);

  // =====================================
  // RESET ON OPEN
  // =====================================

  useEffect(() => {
    if (isOpen) setQuantity(1);
  }, [isOpen]);

  // =====================================
  // HANDLE QUANTITY
  // =====================================

  const handleQty = (e) => {
    let val = parseInt(e.target.value) || 1;

    const max =
      product?.availableQuantity || 0;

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

    if (
      quantity >
      (product?.availableQuantity || 0)
    ) {
      showError("Invalid quantity");
      return;
    }

    try {
      setLoading(true);

      await addImport(
        user.uid,
        product.id,
        product,
        quantity
      );

      await updateAvailableQuantity(
        product.id,
        quantity
      );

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

  const total =
    (product.price || 0) * quantity;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      {/* MODAL CARD */}
      <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl">
        {/* HEADER */}
        <div className="border-b border-slate-200 p-6">
          <h2 className="text-xl font-black">
            Import Product
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Confirm quantity and proceed with
            import
          </p>
        </div>

        {/* BODY */}
        <form
          onSubmit={handleImport}
          className="space-y-6 p-6"
        >
          {/* PRODUCT INFO */}
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">
              Product
            </p>

            <p className="font-bold">
              {product.name}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              ${product.price?.toFixed(2)} per
              unit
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
              max={
                product.availableQuantity
              }
              value={quantity}
              onChange={handleQty}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />

            <p className="mt-2 text-xs text-slate-500">
              Available:{" "}
              {product.availableQuantity}
            </p>
          </div>

          {/* SUMMARY */}
          <div className="rounded-2xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">
              Order Summary
            </p>

            <div className="mt-3 flex justify-between text-sm">
              <span>Subtotal</span>
              <span>
                $
                {(
                  product.price || 0
                ).toFixed(2)}
              </span>
            </div>

            <div className="mt-2 flex justify-between text-sm">
              <span>Quantity</span>
              <span>{quantity}</span>
            </div>

            <div className="mt-4 border-t pt-3 flex justify-between text-lg font-black">
              <span>Total</span>
              <span className="text-blue-600">
                ${total.toFixed(2)}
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
              disabled={
                loading ||
                quantity >
                  (product.availableQuantity ||
                    0)
              }
              className="flex-1 rounded-2xl bg-slate-900 py-3 font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
            >
              {loading
                ? "Processing..."
                : "Confirm Import"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}