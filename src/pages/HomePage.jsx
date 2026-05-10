// Home page - displays banner, latest products, and promotional sections
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import Marquee from "react-fast-marquee";
import { FaGlobe, FaShippingFast, FaLock } from "react-icons/fa";

export default function HomePage() {
  const { fetchLatestProducts } = useProducts();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set dynamic page title
    document.title = "Home - Import Export Hub";

    // Load latest products
    const loadProducts = async () => {
      try {
        const data = await fetchLatestProducts();
        setProducts(data || []);
      } catch (error) {
        console.error("Error loading products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <div>
      {/* Hero Banner Section */}
      <section className="hero bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold mb-4">
              🚢 Global Import & Export Marketplace
            </h1>
            <p className="text-lg mb-8">
              Connect with sellers and buyers worldwide. Browse millions of
              products or start exporting today.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/products" className="btn btn-lg btn-white">
                Browse Products
              </Link>
              <Link
                to="/add-export"
                className="btn btn-lg btn-outline btn-white"
              >
                Start Exporting
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section - scrolling text */}
      <section className="bg-yellow-100 py-3 my-8">
        <Marquee gradient={false} speed={50}>
          <div className="flex items-center gap-8 text-sm font-semibold">
            <span>✨ New products added daily</span>
            <span>🎯 Trusted by 10,000+ traders</span>
            <span>🌍 Available in 50+ countries</span>
            <span>💯 100% secure transactions</span>
            <span>✨ New products added daily</span>
          </div>
        </Marquee>
      </section>

      {/* Latest Products Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="mb-10">
          <h2 className="text-4xl font-bold mb-2">Latest Products</h2>
          <p className="text-gray-600">
            Discover the newest products from around the world
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products available yet</p>
            <p className="text-gray-400">Check back soon for new products!</p>
          </div>
        )}

        {products.length > 0 && (
          <div className="flex justify-center mt-8">
            <Link to="/products" className="btn btn-lg btn-outline">
              View All Products
            </Link>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="bg-base-200 py-12 my-12">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-10">
            Why Choose ImportHub?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card bg-base-100 shadow-md">
              <div className="card-body text-center">
                <FaGlobe size={40} className="mx-auto mb-4 text-primary" />
                <h3 className="card-title justify-center">Global Network</h3>
                <p>
                  Access to suppliers and buyers from 50+ countries worldwide
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="card bg-base-100 shadow-md">
              <div className="card-body text-center">
                <FaShippingFast
                  size={40}
                  className="mx-auto mb-4 text-success"
                />
                <h3 className="card-title justify-center">Fast Shipping</h3>
                <p>
                  Quick and reliable shipping options to ensure timely delivery
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="card bg-base-100 shadow-md">
              <div className="card-body text-center">
                <FaLock size={40} className="mx-auto mb-4 text-info" />
                <h3 className="card-title justify-center">Secure Trading</h3>
                <p>
                  Safe and secure transactions with buyer and seller protection
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-500 text-white py-12 my-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Exporting?</h2>
          <p className="mb-6 text-lg">
            Add your first product to our marketplace in just a few minutes
          </p>
          <Link to="/add-export" className="btn btn-lg btn-white">
            Add Your First Export
          </Link>
        </div>
      </section>
    </div>
  );
}
