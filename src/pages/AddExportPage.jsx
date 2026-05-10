import React, { useEffect, useState } from "react";

import { useNavigate } from "react-router";

import { motion } from "framer-motion";

import { useAuth } from "../context/AuthContext";

import { useProducts } from "../hooks/useProducts";

import { COUNTRIES } from "../utils/constants";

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
      name: "",
      image: "",
      price: "",
      originCountry: "",
      rating: "5",
      availableQuantity: "",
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
      !formData.name ||
      !formData.image ||
      !formData.price ||
      !formData.originCountry ||
      !formData.availableQuantity
    ) {
      showError(
        "Please fill all required fields"
      );
      return;
    }

    try {
      await addProduct(
        {
          name: formData.name,
          image: formData.image,
          price: parseFloat(
            formData.price
          ),
          originCountry:
            formData.originCountry,
          rating: parseFloat(
            formData.rating
          ),
          availableQuantity: parseInt(
            formData.availableQuantity
          ),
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
      showError(error.message);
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
              name="name"
              placeholder="Product Name *"
              value={formData.name}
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

            {/* PRICE + COUNTRY */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input
                type="number"
                name="price"
                placeholder="Price $ *"
                value={formData.price}
                onChange={handleChange}
                className="
                  rounded-2xl border border-slate-300
                  px-4 py-3 outline-none
                  focus:border-blue-500
                  focus:ring-4 focus:ring-blue-100
                "
              />

              <select
                name="originCountry"
                value={
                  formData.originCountry
                }
                onChange={handleChange}
                className="
                  rounded-2xl border border-slate-300
                  px-4 py-3 outline-none
                  focus:border-blue-500
                  focus:ring-4 focus:ring-blue-100
                "
              >
                <option value="">
                  Select Country
                </option>

                {COUNTRIES.map(
                  (country) => (
                    <option
                      key={country}
                      value={country}
                    >
                      {country}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* QUANTITY + RATING */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input
                type="number"
                name="availableQuantity"
                placeholder="Quantity *"
                value={
                  formData.availableQuantity
                }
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
                name="rating"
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
            </div>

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