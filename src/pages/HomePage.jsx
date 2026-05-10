import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import Marquee from "react-fast-marquee";
import { FaGlobe, FaShippingFast, FaLock, FaArrowRight } from "react-icons/fa";

export default function HomePage() {
  const { fetchLatestProducts } = useProducts();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Home | ImportHub";

    const loadProducts = async () => {
      try {
        const data = await fetchLatestProducts();
        setProducts(data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-24 lg:py-32">
          <div className="max-w-4xl">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block mb-5 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
            >
              Trusted Global Trading Platform
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-black leading-tight"
            >
              Modern Import & Export
              <span className="text-blue-600"> Marketplace</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed"
            >
              Connect with verified buyers and suppliers worldwide. Discover
              products, grow your export business, and trade securely.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                to="/products"
                className="btn rounded-xl border-0 bg-slate-900 px-8 text-white hover:bg-slate-800"
              >
                Explore Products
              </Link>

              <Link
                to="/add-export"
                className="btn rounded-xl border border-slate-300 bg-white px-8 text-slate-900 hover:bg-slate-100"
              >
                Become a Seller
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST MARQUEE */}
      <section className="border-y border-slate-200 bg-white py-4">
        <Marquee gradient={false} speed={40}>
          <div className="flex gap-12 text-sm font-medium text-slate-600">
            <span>🌍 Active in 50+ Countries</span>
            <span>🚢 Fast International Shipping</span>
            <span>🔒 Secure Transactions</span>
            <span>📦 Thousands of Products</span>
            <span>⭐ Trusted by Global Traders</span>
          </div>
        </Marquee>
      </section>

      {/* PRODUCTS */}
      <section className="container mx-auto px-4 py-24">
        <div className="mb-14 flex items-end justify-between">
          <div>
            <p className="mb-2 font-semibold uppercase tracking-widest text-blue-600">
              Latest Collection
            </p>

            <h2 className="text-4xl font-black">Newly Added Products</h2>

            <p className="mt-3 text-slate-600">
              Explore trending products from global suppliers.
            </p>
          </div>

          <Link
            to="/products"
            className="hidden items-center gap-2 font-semibold text-blue-600 md:flex"
          >
            View All
            <FaArrowRight />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg text-blue-600"></span>
          </div>
        ) : (
          <>
            {products.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-white p-16 text-center">
                <h3 className="text-2xl font-bold">No Products Found</h3>

                <p className="mt-3 text-slate-500">
                  Products will appear here soon.
                </p>
              </div>
            )}
          </>
        )}
      </section>

      {/* FEATURES */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <p className="font-semibold uppercase tracking-widest text-blue-600">
              Why Choose Us
            </p>

            <h2 className="mt-3 text-4xl font-black">Built for Modern Trade</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* CARD */}
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-10 transition hover:-translate-y-1 hover:shadow-xl">
              <FaGlobe className="mb-6 text-4xl text-blue-600" />

              <h3 className="mb-3 text-2xl font-bold">Global Network</h3>

              <p className="leading-relaxed text-slate-600">
                Connect with trusted suppliers and buyers across the world.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-10 transition hover:-translate-y-1 hover:shadow-xl">
              <FaShippingFast className="mb-6 text-4xl text-blue-600" />

              <h3 className="mb-3 text-2xl font-bold">Fast Shipping</h3>

              <p className="leading-relaxed text-slate-600">
                Reliable shipping and logistics support for smooth delivery.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-10 transition hover:-translate-y-1 hover:shadow-xl">
              <FaLock className="mb-6 text-4xl text-blue-600" />

              <h3 className="mb-3 text-2xl font-bold">Secure Payments</h3>

              <p className="leading-relaxed text-slate-600">
                Protected transactions for both buyers and sellers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-24">
        <div className="rounded-[2rem] bg-slate-900 px-8 py-20 text-center text-white">
          <h2 className="text-4xl font-black">Start Selling Internationally</h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">
            Join thousands of exporters growing their business globally.
          </p>

          <Link
            to="/add-export"
            className="btn mt-8 rounded-xl border-0 bg-blue-600 px-8 text-white hover:bg-blue-700"
          >
            Add Your Product
          </Link>
        </div>
      </section>
    </div>
  );
}
