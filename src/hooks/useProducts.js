// Custom hook for managing products
// Provides functions to fetch, add, update, and delete products from Firestore
import { useState, useCallback } from "react";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  increment,
} from "firebase/firestore";
import { db } from "../config/firebase";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all products from Firestore
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const productsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(productsData);
      return productsData;
    } catch (err) {
      setError(err.message);
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch latest 6 products for home page
  const fetchLatestProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const q = query(
        collection(db, "products"),
        orderBy("createdAt", "desc"),
        // Note: Firestore limit() is applied, would need pagination for large datasets
      );
      const snapshot = await getDocs(q);
      let productsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      // Limit to 6 products
      productsData = productsData.slice(0, 6);
      return productsData;
    } catch (err) {
      setError(err.message);
      console.error("Error fetching latest products:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch products by owner (exporter)
  const fetchExporterProducts = useCallback(async (userId) => {
    try {
      setLoading(true);
      setError(null);
      const q = query(
        collection(db, "products"),
        where("exporterId", "==", userId),
        orderBy("createdAt", "desc"),
      );
      const snapshot = await getDocs(q);
      const productsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      return productsData;
    } catch (err) {
      setError(err.message);
      console.error("Error fetching exporter products:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Add new product to Firestore
  const addProduct = useCallback(async (productData, userId) => {
    try {
      setLoading(true);
      setError(null);
      const docRef = await addDoc(collection(db, "products"), {
        ...productData,
        exporterId: userId,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      return {
        id: docRef.id,
        ...productData,
        exporterId: userId,
        createdAt: new Date(),
      };
    } catch (err) {
      setError(err.message);
      console.error("Error adding product:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update product in Firestore
  const updateProduct = useCallback(async (productId, updateData) => {
    try {
      setLoading(true);
      setError(null);
      const productRef = doc(db, "products", productId);
      await updateDoc(productRef, {
        ...updateData,
        updatedAt: new Date(),
      });
      return { id: productId, ...updateData };
    } catch (err) {
      setError(err.message);
      console.error("Error updating product:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete product from Firestore
  const deleteProduct = useCallback(async (productId) => {
    try {
      setLoading(true);
      setError(null);
      await deleteDoc(doc(db, "products", productId));
    } catch (err) {
      setError(err.message);
      console.error("Error deleting product:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update available quantity (used when importing)
  const updateAvailableQuantity = useCallback(async (productId, quantity) => {
    try {
      setLoading(true);
      setError(null);
      const productRef = doc(db, "products", productId);
      // Use increment to safely decrement the available quantity
      await updateDoc(productRef, {
        availableQuantity: increment(-quantity),
        updatedAt: new Date(),
      });
    } catch (err) {
      setError(err.message);
      console.error("Error updating available quantity:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    products,
    loading,
    error,
    fetchProducts,
    fetchLatestProducts,
    fetchExporterProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    updateAvailableQuantity,
  };
}
