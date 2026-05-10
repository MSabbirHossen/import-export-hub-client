// Product Details page - shows full product information with import capability
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";
import { FaStar } from "react-icons/fa";
import ImportModal from "../components/ImportModal";
import { DEFAULT_PRODUCT_IMAGE } from "../utils/constants";
import { showError } from "../utils/helpers";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [importModalOpen, setImportModalOpen] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        // Query Firestore for product by ID
        const q = query(collection(db, "products"), where("id", "==", id));
        const snapshot = await getDocs(q);

        // Alternative: directly fetch by document ID
        if (snapshot.empty) {
          const docRef = await import("firebase/firestore").then((mod) =>
            mod.getDoc(mod.doc(db, "products", id)),
          );
          if (docRef.exists()) {
            const productData = {
              id: docRef.id,
              ...docRef.data(),
            };
            setProduct(productData);
            document.title = `${productData.name} - Import Export Hub`;
          } else {
            showError("Product not found");
            navigate("/products");
          }
        } else {
          const productData = {
            id: snapshot.docs[0].id,
            ...snapshot.docs[0].data(),
          };
          setProduct(productData);
          document.title = `${productData.name} - Import Export Hub`;
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        showError("Failed to load product details");
      } finally {
        setLoading(false);
      }
    };

    // Simpler approach: fetch by document ID directly
    const fetchProductById = async () => {
      try {
        setLoading(true);
        const { getDoc, doc } = await import("firebase/firestore");
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const productData = {
            id: docSnap.id,
            ...docSnap.data(),
          };
          setProduct(productData);
          document.title = `${productData.name} - Import Export Hub`;
        } else {
          showError("Product not found");
          navigate("/products");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        showError("Failed to load product details");
      } finally {
        setLoading(false);
      }
    };

    fetchProductById();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12">
        <p className="text-center text-lg text-gray-500">Product not found</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <div className="breadcrumbs text-sm mb-6">
        <ul>
          <li>
            <a href="/products">Products</a>
          </li>
          <li>{product.name}</li>
        </ul>
      </div>

      {/* Product Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="flex items-center justify-center bg-base-200 rounded-lg min-h-96">
          <img
            src={product.image || DEFAULT_PRODUCT_IMAGE}
            alt={product.name}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

        {/* Product Info */}
        <div>
          {/* Title and Rating */}
          <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={
                    i < Math.floor(product.rating || 0)
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
            <span className="text-lg font-semibold">
              {product.rating || 0}/5
            </span>
          </div>

          {/* Price */}
          <div className="mb-6">
            <p className="text-sm text-gray-500">Price</p>
            <p className="text-5xl font-bold text-primary">
              ${product.price?.toFixed(2) || "0.00"}
            </p>
          </div>

          {/* Stock Information */}
          <div className="bg-base-200 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-600">Available Quantity</p>
            <p className="text-3xl font-bold">
              {product.availableQuantity || 0}{" "}
              {product.availableQuantity > 1 ? "items" : "item"}
            </p>
            {product.availableQuantity === 0 && (
              <p className="text-error mt-2">Out of stock</p>
            )}
          </div>

          {/* Origin Country */}
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-2">Origin Country</p>
            <span className="badge badge-lg badge-outline">
              {product.originCountry}
            </span>
          </div>

          {/* Description */}
          {product.description && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          {/* Import Button */}
          <button
            onClick={() => setImportModalOpen(true)}
            className="btn btn-primary btn-lg w-full"
            disabled={product.availableQuantity === 0}
          >
            {product.availableQuantity > 0 ? "Import Now" : "Out of Stock"}
          </button>

          {/* Back Button */}
          <button
            onClick={() => navigate("/products")}
            className="btn btn-ghost w-full mt-2"
          >
            Back to Products
          </button>
        </div>
      </div>

      {/* Import Modal */}
      <ImportModal
        product={product}
        isOpen={importModalOpen}
        onClose={() => setImportModalOpen(false)}
        onSuccess={() => {
          // Refresh product to see updated quantity
          window.location.reload();
        }}
      />
    </div>
  );
}
