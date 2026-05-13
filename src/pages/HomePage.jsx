import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";

import {
  FaArrowRight,
  FaGlobe,
  FaLock,
  FaShippingFast,
  FaBoxOpen,
  FaChartLine,
} from "react-icons/fa";

import ProductCard from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";

export default function HomePage() {
  const { fetchLatestProducts } = useProducts();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "ImportHub | Global Trade Marketplace";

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
    <main className="overflow-hidden bg-slate-50 text-slate-900">
      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      <section className="relative border-b border-slate-200">
        {/* Background Glow */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-100 blur-3xl opacity-40"></div>
        </div>

        <div className="container relative mx-auto grid min-h-[90vh] items-center gap-16 px-4 py-20 lg:grid-cols-2">
          {/* LEFT */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
            >
              🌍 Trusted by Global Traders
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-8 text-5xl font-black leading-tight md:text-7xl"
            >
              Simplifying
              <span className="block text-blue-600">
                Global Trade
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-slate-600"
            >
              Discover products, connect with suppliers, and
              grow your import-export business with a modern
              marketplace built for international trade.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link to="/products" className="btn-primary">
                Explore Products
              </Link>

              <Link to="/add-export" className="btn-secondary">
                Start Selling
              </Link>
            </motion.div>

            {/* STATS */}
            <div className="mt-14 grid grid-cols-3 gap-6 border-t border-slate-200 pt-8">
              <div>
                <h3 className="text-3xl font-black">50+</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Countries
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black">10K+</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Traders
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black">24/7</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Support
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200/50">
              <img
                src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1400&auto=format&fit=crop"
                alt="Global Trade"
                className="h-[500px] w-full rounded-[1.5rem] object-cover"
              />
            </div>

            {/* FLOATING CARD */}
            <div className="absolute -bottom-8 -left-8 hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xl lg:block">
              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-blue-100 p-4 text-blue-600">
                  <FaChartLine className="text-2xl" />
                </div>

                <div>
                  <h4 className="font-bold">
                    Growing Marketplace
                  </h4>
                  <p className="text-sm text-slate-500">
                    Thousands of active listings
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================= */}
      {/* MARQUEE */}
      {/* ================================================= */}

      <section className="border-b border-slate-200 bg-white py-5">
        <Marquee gradient={false} speed={40}>
          <div className="flex gap-14 text-sm font-semibold text-slate-600">
            <span>🚢 Fast Global Shipping</span>
            <span>🔒 Secure Transactions</span>
            <span>🌎 International Suppliers</span>
            <span>📦 Verified Products</span>
            <span>⭐ Trusted Marketplace</span>
            <span>💼 B2B Trading Platform</span>
          </div>
        </Marquee>
      </section>

      {/* ================================================= */}
      {/* PRODUCTS */}
      {/* ================================================= */}

      <section className="container mx-auto px-4 py-24">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-semibold uppercase tracking-[0.2em] text-blue-600">
              Latest Products
            </p>

            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Trending Marketplace Listings
            </h2>

            <p className="mt-5 max-w-2xl text-lg text-slate-600">
              Explore newly added products from trusted
              suppliers worldwide.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:gap-3"
          >
            View All Products
            <FaArrowRight />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-24">
            <span className="loading loading-spinner loading-lg text-blue-600"></span>
          </div>
        ) : products.length > 0 ? (
          <div className="grid auto-rows-fr grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-20 text-center">
            <h3 className="text-3xl font-black">
              No Products Available
            </h3>

            <p className="mt-4 text-slate-500">
              New products will appear here soon.
            </p>
          </div>
        )}
      </section>

      {/* ================================================= */}
      {/* FEATURES */}
      {/* ================================================= */}

      <section className="border-y border-slate-200 bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-20 max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-[0.2em] text-blue-600">
              Why ImportHub
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Built for Modern International Trade
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Everything you need to connect with suppliers,
              manage listings, and trade confidently.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* CARD */}
            <div className="group rounded-[2rem] border border-slate-200 bg-slate-50 p-10 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-xl">
              <div className="mb-8 inline-flex rounded-2xl bg-blue-100 p-5 text-blue-600">
                <FaGlobe className="text-3xl" />
              </div>

              <h3 className="text-2xl font-black">
                Global Reach
              </h3>

              <p className="mt-5 leading-relaxed text-slate-600">
                Connect with buyers and suppliers from more
                than 50 countries around the world.
              </p>
            </div>

            <div className="group rounded-[2rem] border border-slate-200 bg-slate-50 p-10 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-xl">
              <div className="mb-8 inline-flex rounded-2xl bg-blue-100 p-5 text-blue-600">
                <FaShippingFast className="text-3xl" />
              </div>

              <h3 className="text-2xl font-black">
                Fast Logistics
              </h3>

              <p className="mt-5 leading-relaxed text-slate-600">
                Reliable delivery and shipping solutions for
                international businesses.
              </p>
            </div>

            <div className="group rounded-[2rem] border border-slate-200 bg-slate-50 p-10 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-xl">
              <div className="mb-8 inline-flex rounded-2xl bg-blue-100 p-5 text-blue-600">
                <FaLock className="text-3xl" />
              </div>

              <h3 className="text-2xl font-black">
                Secure Trading
              </h3>

              <p className="mt-5 leading-relaxed text-slate-600">
                Safe payments and verified listings help you
                trade with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* CTA */}
      {/* ================================================= */}

      <section className="container mx-auto px-4 py-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 px-8 py-20 text-center text-white md:px-16">
          {/* Glow */}
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/30 blur-3xl"></div>

          <div className="relative">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 backdrop-blur">
              <FaBoxOpen className="text-3xl" />
            </div>

            <h2 className="text-4xl font-black md:text-5xl">
              Ready to Expand Your Business?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Start listing products, connect with global
              traders, and grow your international business.
            </p>

            <Link
              to="/add-export"
              className="mt-10 inline-flex rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              Add Your First Product
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
