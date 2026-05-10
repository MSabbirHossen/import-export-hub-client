// ImportModal component - modal for importing products with quantity selection
import React, { useState, useEffect } from "react";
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

  // Reset quantity when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
    }
  }, [isOpen]);

  // Handle quantity change
  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value) || 1;
    // Prevent quantity from exceeding available
    if (value > (product?.availableQuantity || 0)) {
      setQuantity(product?.availableQuantity || 0);
    } else if (value < 1) {
      setQuantity(1);
    } else {
      setQuantity(value);
    }
  };

  // Handle import submission
  const handleImport = async (e) => {
    e.preventDefault();

    // Validate
    if (!user) {
      showError("Please login to import products");
      return;
    }

    if (quantity > (product?.availableQuantity || 0)) {
      showError(
        `Cannot import more than ${product?.availableQuantity || 0} items`,
      );
      return;
    }

    try {
      setLoading(true);

      // Add to imports collection
      await addImport(user.uid, product.id, product, quantity);

      // Update available quantity in products
      await updateAvailableQuantity(product.id, quantity);

      showSuccess(`Successfully imported ${quantity} item(s)`);
      setQuantity(1);
      onClose();
      if (onSuccess) onSuccess();
    } catch (error) {
      showError("Failed to import product: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !product) return null;

  return (
    <dialog className="modal modal-open">
      <div className="modal-box w-11/12 max-w-sm">
        <h3 className="font-bold text-lg">{product.name}</h3>

        <form onSubmit={handleImport} className="py-4">
          {/* Quantity Input */}
          <div className="form-control mb-4">
            <label className="label">
              <span className="label-text">Quantity to Import</span>
            </label>
            <input
              type="number"
              min="1"
              max={product.availableQuantity || 0}
              value={quantity}
              onChange={handleQuantityChange}
              className="input input-bordered"
              required
            />
            <label className="label">
              <span className="label-text-alt">
                Available: {product.availableQuantity || 0}
              </span>
            </label>
          </div>

          {/* Total Price */}
          <div className="bg-base-200 p-3 rounded-lg mb-4">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Total:</span>
              <span className="text-lg font-bold text-primary">
                ${((product.price || 0) * quantity).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <div className="modal-action">
            <button
              type="button"
              onClick={onClose}
              className="btn"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || quantity > (product.availableQuantity || 0)}
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Importing...
                </>
              ) : (
                "Confirm Import"
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Modal Close on Outside Click */}
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
}
