import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { FiSearch } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa";

import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";

import { searchByName } from "../utils/helpers";

export default function AllProductsPage() {
  const {
    products,
    loading,
    fetchProducts,
  } = useProducts();

  const [filteredProducts, setFilteredProducts] =
    useState([]);

  const [searchTerm, setSearchTerm] =
    useState("");

  // ======================================================
  // FETCH PRODUCTS
  // ======================================================

  useEffect(() => {
    document.title = "Products | ImportHub";

    fetchProducts(1, 100);
  }, []);

  // ======================================================
  // FILTER PRODUCTS
  // ======================================================

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredProducts(products);
    } else {
      const filtered = searchByName(
        products,
        searchTerm
      );

      setFilteredProducts(filtered);
    }
  }, [products, searchTerm]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      <section className="border-b border-slate-200 bg-white">
        <div className="container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <p className="mb-4 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              Global Product Marketplace
            </p>

            <h1 className="text-5xl font-black leading-tight">
              Discover Products
              <span className="block text-blue-600">
                From Around The World
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              Explore trusted import and export
              products from verified suppliers
              and global businesses.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================================================= */}
      {/* SEARCH */}
      {/* ================================================= */}

      <section className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* SEARCH BOX */}
            <div className="relative w-full max-w-xl">
              <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-slate-400" />

              <input
                type="text"
                placeholder="Search products by name..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                className="
                  w-full rounded-2xl border border-slate-300
                  bg-white py-4 pl-14 pr-5
                  outline-none transition
                  placeholder:text-slate-400
                  focus:border-blue-500
                  focus:ring-4 focus:ring-blue-100
                "
              />
            </div>

            {/* RESULTS */}
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <span className="font-semibold text-slate-900">
                {filteredProducts.length}
              </span>

              product
              {filteredProducts.length !== 1 &&
                "s"}{" "}
              found
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* PRODUCTS */}
      {/* ================================================= */}

      <section className="container mx-auto px-4 py-16">
        {/* LOADING */}
        {loading ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white"
              >
                <div className="h-64 animate-pulse bg-slate-200"></div>

                <div className="space-y-4 p-6">
                  <div className="h-6 w-3/4 animate-pulse rounded bg-slate-200"></div>

                  <div className="h-4 w-full animate-pulse rounded bg-slate-200"></div>

                  <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200"></div>

                  <div className="h-12 animate-pulse rounded-2xl bg-slate-200"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* PRODUCTS GRID */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map(
                  (product) => (
                    <ProductCard
                      key={product._id}
                      product={product}
                    />
                  )
                )}
              </div>
            ) : (
              /* EMPTY STATE */
              <div className="flex flex-col items-center justify-center rounded-[2rem] border border-slate-200 bg-white px-6 py-24 text-center">
                <div className="rounded-3xl bg-slate-100 p-6">
                  <FiSearch className="text-5xl text-slate-400" />
                </div>

                <h2 className="mt-8 text-3xl font-black">
                  No Products Found
                </h2>

                <p className="mt-4 max-w-md text-slate-500">
                  {searchTerm
                    ? "We couldn't find products matching your search."
                    : "Products will appear here once suppliers add them."}
                </p>

                {searchTerm && (
                  <button
                    onClick={() =>
                      setSearchTerm("")
                    }
                    className="
                      mt-8 inline-flex items-center gap-2
                      rounded-2xl bg-slate-900
                      px-6 py-4
                      font-semibold text-white
                      transition hover:bg-slate-800
                    "
                  >
                    Clear Search
                    <FaArrowRight />
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
