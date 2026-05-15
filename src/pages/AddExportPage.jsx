import React, { useEffect, useState } from "react";

import { useNavigate } from "react-router";

import { motion } from "framer-motion";

import { useAuth } from "../context/AuthContext";

import { useProducts } from "../hooks/useProducts";

import {
  showSuccess,
  showError,
} from "../utils/helpers";

export default function AddExportPage() {
  const { user } = useAuth();

  const { addProduct, loading } =
    useProducts();

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      productName: "",
      image: "",
      unitPrice: "",
      currency: "USD",
      category: "",
      originCountry: "",
      quantity: "",
      unit: "pcs",
      rating: "0",
      description: "",
    });

  useEffect(() => {
    document.title =
      "Add Export | ImportHub";
  }, []);

  // =========================================
  // HANDLE CHANGE
  // =========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================
  // SUBMIT
  // =========================================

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
      showError(
        "Please fill all required fields"
      );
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
          availableQuantity: parseInt(formData.quantity),
          quantity: parseInt(formData.quantity),
          currency: formData.currency || "USD",
          unit: formData.unit || "unit",
          description:
            formData.description,
        },
        user.uid
      );

      showSuccess(
        "Product added successfully!"
      );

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

  // =========================================
  // UI
  // =========================================

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="container mx-auto grid grid-cols-1 gap-10 px-4 py-16 lg:grid-cols-2 lg:items-start">
        {/* ===================================== */}
        {/* LEFT INFO SECTION */}
        {/* ===================================== */}

        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:sticky lg:top-24"
        >
          <p className="mb-4 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            Seller Dashboard
          </p>

          <h1 className="text-5xl font-black leading-tight">
            Add Your Export
            <span className="block text-blue-600">
              To Global Marketplace
            </span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-600">
            List your products and connect
            with international buyers in
            minutes. Grow your export
            business globally.
          </p>

          {/* BENEFITS */}
          <div className="mt-10 space-y-4 text-slate-600">
            <p>✔ Reach global buyers</p>
            <p>✔ Secure trading system</p>
            <p>✔ Fast product listing</p>
            <p>✔ Verified marketplace</p>
          </div>
        </motion.div>

        {/* ===================================== */}
        {/* FORM CARD */}
        {/* ===================================== */}

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="
            rounded-[2rem] border border-slate-200
            bg-white p-8 shadow-xl
          "
        >
          <h2 className="text-3xl font-black">
            Product Details
          </h2>

          <p className="mt-2 text-slate-500">
            Fill in the information below
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            {/* NAME */}
            <input
              type="text"
              name="productName"
              placeholder="Product Name *"
              value={formData.productName}
              onChange={handleChange}
              className="
                w-full rounded-2xl border
                border-slate-300 px-4 py-3
                outline-none transition
                focus:border-blue-500
                focus:ring-4 focus:ring-blue-100
              "
            />

            {/* IMAGE */}
            <input
              type="url"
              name="image"
              placeholder="Image URL *"
              value={formData.image}
              onChange={handleChange}
              className="
                w-full rounded-2xl border
                border-slate-300 px-4 py-3
                outline-none transition
                focus:border-blue-500
                focus:ring-4 focus:ring-blue-100
              "
            />

            {formData.image && (
              <div className="overflow-hidden rounded-2xl border border-slate-200">
                <img
                  src={formData.image}
                  alt="preview"
                  className="h-48 w-full object-cover"
                />
              </div>
            )}

            {/* PRICE + CATEGORY */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input
                type="number"
                name="unitPrice"
                placeholder="Unit Price *"
                value={formData.unitPrice}
                onChange={handleChange}
                className="
                  rounded-2xl border border-slate-300
                  px-4 py-3 outline-none
                  focus:border-blue-500
                  focus:ring-4 focus:ring-blue-100
                "
              />

              <input
                type="text"
                name="category"
                placeholder="Category *"
                value={formData.category}
                onChange={handleChange}
                className="
                  rounded-2xl border border-slate-300
                  px-4 py-3 outline-none
                  focus:border-blue-500
                  focus:ring-4 focus:ring-blue-100
                "
              />
            </div>

            {/* ORIGIN + QUANTITY */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input
                type="text"
                name="originCountry"
                placeholder="Origin Country *"
                value={formData.originCountry}
                onChange={handleChange}
                className="
                  rounded-2xl border border-slate-300
                  px-4 py-3 outline-none
                  focus:border-blue-500
                  focus:ring-4 focus:ring-blue-100
                "
              />

              <input
                type="number"
                name="quantity"
                placeholder="Quantity *"
                value={
                  formData.quantity
                }
                onChange={handleChange}
                className="
                  rounded-2xl border border-slate-300
                  px-4 py-3 outline-none
                  focus:border-blue-500
                  focus:ring-4 focus:ring-blue-100
                "
              />
            </div>

            {/* RATING + CURRENCY */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input
                type="number"
                name="rating"
                placeholder="Rating (0-5)"
                min="0"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={handleChange}
                className="
                  rounded-2xl border border-slate-300
                  px-4 py-3 outline-none
                  focus:border-blue-500
                  focus:ring-4 focus:ring-blue-100
                "
              />

              <input
                type="text"
                name="currency"
                placeholder="Currency"
                value={formData.currency}
                onChange={handleChange}
                className="
                  rounded-2xl border border-slate-300
                  px-4 py-3 outline-none
                  focus:border-blue-500
                  focus:ring-4 focus:ring-blue-100
                "
              />
            </div>

            {/* UNIT */}
            <input
              type="text"
              name="unit"
              placeholder="Unit"
              value={formData.unit}
              onChange={handleChange}
              className="
                w-full rounded-2xl border
                border-slate-300 px-4 py-3
                outline-none transition
                focus:border-blue-500
                focus:ring-4 focus:ring-blue-100
              "
            />

            {/* DESCRIPTION */}
            <textarea
              name="description"
              placeholder="Product description..."
              value={
                formData.description
              }
              onChange={handleChange}
              rows="4"
              className="
                w-full rounded-2xl border
                border-slate-300 px-4 py-3
                outline-none transition
                focus:border-blue-500
                focus:ring-4 focus:ring-blue-100
              "
            />

            {/* BUTTONS */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="
                  flex-1 rounded-2xl
                  bg-slate-900 px-6 py-4
                  font-semibold text-white
                  transition hover:bg-slate-800
                "
              >
                {loading
                  ? "Adding..."
                  : "Add Export"}
              </button>

              <button
                type="button"
                onClick={() =>
                  navigate("/my-exports")
                }
                className="
                  rounded-2xl border
                  border-slate-300 px-6 py-4
                  font-semibold
                  transition hover:bg-slate-100
                "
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
