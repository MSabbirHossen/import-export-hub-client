// Custom hook for managing products
// Provides functions to fetch, add, update, and delete products via Backend API
import { useState, useCallback } from "react";
import { productAPI } from "../utils/api";

const getApiErrorMessage = (err, fallback = "Something went wrong") => {
  const errors = err.response?.data?.errors;

  if (Array.isArray(errors) && errors.length > 0) {
    return errors.join(", ");
  }

  return err.response?.data?.message || err.message || fallback;
};

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all products from Backend API
  const fetchProducts = useCallback(async (page = 1, limit = 100) => {
    try {
      setLoading(true);
      setError(null);
      const response = await productAPI.getAll(page, limit);
      // Response is: { data: [...products], pagination: {...} }
      const productsData = response?.data || [];
      setProducts(productsData);
      return productsData;
    } catch (err) {
      const errorMsg = getApiErrorMessage(err);
      setError(errorMsg);
      console.error("❌ Error fetching products:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch latest 6 products for home page
  const fetchLatestProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await productAPI.getLatest();
      // Response is: { data: [...products], pagination: {...} }
      const productsData = response?.data || [];
      return productsData;
    } catch (err) {
      const errorMsg = getApiErrorMessage(err);
      setError(errorMsg);
      console.error("❌ Error fetching latest products:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch products by owner (exporter)
  const fetchExporterProducts = useCallback(async (userId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await productAPI.getMyProducts();
      // Response is: { data: [...products], pagination: {...} }
      const productsData = response?.data || [];
      return productsData;
    } catch (err) {
      const errorMsg = getApiErrorMessage(err);
      setError(errorMsg);
      console.error("❌ Error fetching exporter products:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Search products by query
  const searchProducts = useCallback(async (query) => {
    try {
      setLoading(true);
      setError(null);
      const response = await productAPI.search(query);
      // Response is: { data: [...products], pagination: {...} }
      const productsData = response?.data || [];
      return productsData;
    } catch (err) {
      const errorMsg = getApiErrorMessage(err);
      setError(errorMsg);
      console.error("❌ Error searching products:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Get single product by ID
  const getProductById = useCallback(async (productId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await productAPI.getById(productId);
      // For single resource, response will be the full response or just the product
      return response.data || response;
    } catch (err) {
      const errorMsg = getApiErrorMessage(err);
      setError(errorMsg);
      console.error("❌ Error fetching product:", err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Add new product via Backend API
  const addProduct = useCallback(async (productData, userId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await productAPI.create({
        ...productData,
        exporterId: userId,
      });
      // Response will have the created product
      const newProduct = response.data || response;
      setProducts((prev) => [newProduct, ...prev]);
      return newProduct;
    } catch (err) {
      const errorMsg = getApiErrorMessage(err, "Error adding product");
      setError(errorMsg);
      console.error("❌ Error adding product:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update product via Backend API
  const updateProduct = useCallback(async (productId, updateData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await productAPI.update(productId, {
        ...updateData,
      });
      const updatedProduct = response.data || response;
      setProducts((prev) =>
        prev.map((p) => (p._id === productId ? updatedProduct : p)),
      );
      return updatedProduct;
    } catch (err) {
      const errorMsg = getApiErrorMessage(err, "Error updating product");
      setError(errorMsg);
      console.error("❌ Error updating product:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete product via Backend API
  const deleteProduct = useCallback(async (productId) => {
    try {
      setLoading(true);
      setError(null);
      await productAPI.delete(productId);
      setProducts((prev) => prev.filter((p) => p._id !== productId));
    } catch (err) {
      const errorMsg = getApiErrorMessage(err);
      setError(errorMsg);
      console.error("❌ Error deleting product:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Optimistically update available quantity for a product in local state
  const updateAvailableQuantity = useCallback((productId, decrement = 0) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p._id !== productId) return p;

        const current = Number(p.availableQuantity ?? p.quantity ?? 0);
        const next = Math.max(0, current - Number(decrement || 0));

        return {
          ...p,
          availableQuantity: next,
        };
      }),
    );
  }, []);

  return {
    products,
    loading,
    error,
    fetchProducts,
    fetchLatestProducts,
    fetchExporterProducts,
    searchProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct,
    updateAvailableQuantity,
  };
}
