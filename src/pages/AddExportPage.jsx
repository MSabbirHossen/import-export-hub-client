// Add Export page - form to create and add new products
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useProducts } from "../hooks/useProducts";
import { COUNTRIES } from "../utils/constants";
import { showSuccess, showError } from "../utils/helpers";

export default function AddExportPage() {
  const { user } = useAuth();
  const { addProduct, loading } = useProducts();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    originCountry: "",
    rating: "5",
    availableQuantity: "",
    description: "",
  });

  useEffect(() => {
    document.title = "Add Export - Import Export Hub";
  }, []);

  // Handle form field change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (
      !formData.name ||
      !formData.image ||
      !formData.price ||
      !formData.originCountry ||
      !formData.availableQuantity
    ) {
      showError("Please fill in all required fields");
      return;
    }

    try {
      // Add product to database
      const newProduct = await addProduct(
        {
          name: formData.name,
          image: formData.image,
          price: parseFloat(formData.price),
          originCountry: formData.originCountry,
          rating: parseFloat(formData.rating),
          availableQuantity: parseInt(formData.availableQuantity),
          description: formData.description,
        },
        user.uid,
      );

      showSuccess("Product added successfully!");
      navigate("/my-exports");
    } catch (error) {
      showError("Failed to add product: " + error.message);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-10 max-w-2xl">
        <h1 className="text-4xl font-bold mb-2">Add Your Export</h1>
        <p className="text-gray-600">
          Fill in the details below to add a new product to the marketplace
        </p>
      </div>

      {/* Form */}
      <div className="card bg-base-100 shadow-lg max-w-2xl">
        <div className="card-body">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Product Name */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Product Name *</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter product name"
                value={formData.name}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
            </div>

            {/* Image URL */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Product Image URL *
                </span>
              </label>
              <input
                type="url"
                name="image"
                placeholder="https://example.com/image.jpg"
                value={formData.image}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
              {formData.image && (
                <img
                  src={formData.image}
                  alt="Preview"
                  className="w-32 h-32 object-cover rounded mt-2"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/400x300?text=Image+Error";
                  }}
                />
              )}
            </div>

            {/* Price */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Price ($) *</span>
              </label>
              <input
                type="number"
                name="price"
                placeholder="0.00"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
            </div>

            {/* Origin Country */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Origin Country *
                </span>
              </label>
              <select
                name="originCountry"
                value={formData.originCountry}
                onChange={handleChange}
                className="select select-bordered"
                required
              >
                <option value="">Select a country</option>
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            {/* Rating */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Rating (0-5)</span>
              </label>
              <input
                type="number"
                name="rating"
                min="0"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={handleChange}
                className="input input-bordered"
              />
            </div>

            {/* Available Quantity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Available Quantity *
                </span>
              </label>
              <input
                type="number"
                name="availableQuantity"
                placeholder="0"
                min="1"
                value={formData.availableQuantity}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
            </div>

            {/* Description */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Description</span>
              </label>
              <textarea
                name="description"
                placeholder="Describe your product..."
                value={formData.description}
                onChange={handleChange}
                className="textarea textarea-bordered h-24"
              ></textarea>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 mt-6">
              <button
                type="submit"
                className="btn btn-primary flex-1"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Adding...
                  </>
                ) : (
                  "Add Export"
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate("/my-exports")}
                className="btn btn-ghost flex-1"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
