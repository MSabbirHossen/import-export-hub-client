import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";

import { useAuth } from "../context/AuthContext";
import { useProducts } from "../hooks/useProducts";
import { showError, showSuccess } from "../utils/helpers";

export default function AddExportPage() {
  const { user } = useAuth();
  const { addProduct, loading } = useProducts();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    productName: "",
    image: "",
    unitPrice: "",
    currency: "USD",
    category: "",
    originCountry: "",
    quantity: "",
    unit: "pcs",
    rating: "5",
    description: "",
  });

  useEffect(() => {
    document.title = "Add Export | ImportHub";
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.productName ||
      !formData.image ||
      !formData.unitPrice ||
      !formData.category ||
      !formData.originCountry ||
      !formData.quantity
    ) {
      showError("Please fill all required fields");
      return;
    }

    try {
      await addProduct(
        {
          name: formData.productName,
          productName: formData.productName,
          image: formData.image,
          images: [formData.image],
          price: parseFloat(formData.unitPrice),
          unitPrice: parseFloat(formData.unitPrice),
          originCountry: formData.originCountry,
          country: formData.originCountry,
          rating: parseFloat(formData.rating || 0),
          category: formData.category,
          availableQuantity: parseInt(formData.quantity, 10),
          quantity: parseInt(formData.quantity, 10),
          currency: formData.currency || "USD",
          unit: formData.unit || "unit",
          description: formData.description,
        },
        user.uid,
      );

      showSuccess("Product added successfully!");
      navigate("/my-exports");
    } catch (error) {
      const errors = error.response?.data?.errors;
      const message =
        Array.isArray(errors) && errors.length > 0
          ? errors.join(", ")
          : error.response?.data?.message || error.message;

      showError(message);
    }
  };

  const inputClass =
    "auth-input w-full rounded-2xl border border-base-300 bg-base-100 px-4 py-3 outline-none transition placeholder:text-base-content/40 focus:border-primary focus:ring-4 focus:ring-primary/10";

  return (
    <main className="min-h-screen bg-base-100 text-base-content">
      <div className="container mx-auto grid grid-cols-1 gap-10 px-4 py-16 lg:grid-cols-2 lg:items-start">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:sticky lg:top-24"
        >
          <p className="mb-4 inline-flex rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            Seller Dashboard
          </p>

          <h1 className="text-5xl font-black leading-tight">
            Add Your Export
            <span className="block text-primary">To Global Marketplace</span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-base-content/70">
            List your products and connect with international buyers in minutes.
            Grow your export business globally.
          </p>

          <div className="mt-10 space-y-4 text-base-content/70">
            <p>Reach global buyers</p>
            <p>Secure trading system</p>
            <p>Fast product listing</p>
            <p>Verified marketplace</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-[2rem] border border-base-300 bg-base-100 p-8 shadow-xl"
        >
          <h2 className="text-3xl font-black">Product Details</h2>

          <p className="mt-2 text-base-content/60">
            Fill in the information below
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="export-product-name"
                className="mb-2 block text-sm font-semibold"
              >
                Product Name
              </label>

              <input
                id="export-product-name"
                type="text"
                name="productName"
                placeholder="Product Name *"
                value={formData.productName}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="export-image-url"
                className="mb-2 block text-sm font-semibold"
              >
                Image URL
              </label>

              <input
                id="export-image-url"
                type="url"
                name="image"
                placeholder="Image URL *"
                value={formData.image}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {formData.image && (
              <div className="overflow-hidden rounded-2xl border border-base-300">
                <img
                  src={formData.image}
                  alt="preview"
                  className="h-48 w-full object-cover"
                />
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="export-unit-price"
                  className="mb-2 block text-sm font-semibold"
                >
                  Unit Price
                </label>

                <input
                  id="export-unit-price"
                  type="number"
                  name="unitPrice"
                  placeholder="Unit Price *"
                  value={formData.unitPrice}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="export-category"
                  className="mb-2 block text-sm font-semibold"
                >
                  Category
                </label>

                <input
                  id="export-category"
                  type="text"
                  name="category"
                  placeholder="Category *"
                  value={formData.category}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="export-origin-country"
                  className="mb-2 block text-sm font-semibold"
                >
                  Origin Country
                </label>

                <input
                  id="export-origin-country"
                  type="text"
                  name="originCountry"
                  placeholder="Origin Country *"
                  value={formData.originCountry}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="export-quantity"
                  className="mb-2 block text-sm font-semibold"
                >
                  Quantity
                </label>

                <input
                  id="export-quantity"
                  type="number"
                  name="quantity"
                  placeholder="Quantity *"
                  value={formData.quantity}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="export-rating"
                  className="mb-2 block text-sm font-semibold"
                >
                  Rating
                </label>

                <input
                  id="export-rating"
                  type="number"
                  name="rating"
                  placeholder="Rating (0-5)"
                  min="0"
                  max="5"
                  step="0.1"
                  value={formData.rating}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="export-currency"
                  className="mb-2 block text-sm font-semibold"
                >
                  Currency
                </label>

                <input
                  id="export-currency"
                  type="text"
                  name="currency"
                  placeholder="Currency"
                  value={formData.currency}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="export-unit"
                className="mb-2 block text-sm font-semibold"
              >
                Unit
              </label>

              <input
                id="export-unit"
                type="text"
                name="unit"
                placeholder="Unit"
                value={formData.unit}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="export-description"
                className="mb-2 block text-sm font-semibold"
              >
                Description
              </label>

              <textarea
                id="export-description"
                name="description"
                placeholder="Product description..."
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className={inputClass}
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary flex-1 rounded-2xl px-6 py-4 text-base font-semibold disabled:opacity-50"
              >
                {loading ? "Adding..." : "Add Export"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/my-exports")}
                className="btn btn-outline rounded-2xl px-6 py-4 text-base font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </main>
  );
}
