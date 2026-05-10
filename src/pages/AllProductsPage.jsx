// All Products page - displays all products with search functionality
import React, { useEffect, useState } from "react";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import { searchByName } from "../utils/helpers";
import { FiSearch } from "react-icons/fi";

export default function AllProductsPage() {
  const { products, loading, fetchProducts } = useProducts();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    document.title = "All Products - Import Export Hub";
    fetchProducts();
  }, []);

  // Update filtered products when products or search term changes
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredProducts(products);
    } else {
      const filtered = searchByName(products, searchTerm);
      setFilteredProducts(filtered);
    }
  }, [products, searchTerm]);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2">All Products</h1>
        <p className="text-gray-600">
          Browse our complete catalog of global products
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="input-group w-full max-w-md">
          <input
            type="text"
            placeholder="Search products by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input input-bordered w-full"
          />
          <span className="bg-base-300 px-4 flex items-center">
            <FiSearch size={20} />
          </span>
        </div>
        {searchTerm && (
          <p className="text-sm text-gray-500 mt-2">
            Found {filteredProducts.length} product(s)
          </p>
        )}
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="flex justify-center items-center py-12">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            {searchTerm
              ? "No products found matching your search"
              : "No products available"}
          </p>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="link link-primary mt-2"
            >
              Clear search
            </button>
          )}
        </div>
      )}
    </div>
  );
}
