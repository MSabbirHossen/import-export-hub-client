// Custom hook for managing user imports
// Provides functions to add, fetch, and remove imports via Backend API
import { useState, useCallback } from "react";
import { importAPI } from "../utils/api";

export function useImports() {
  const [imports, setImports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Add product to user's imports via Backend API
  const addImport = useCallback(
    async (userId, productId, importData) => {
      try {
        setLoading(true);
        setError(null);
        const response = await importAPI.create({
          ...importData,
          productId,
          importerId: userId,
        });
        const newImport = response.data || response;
        setImports([newImport, ...imports]);
        return newImport;
      } catch (err) {
        const errorMsg = err.response?.data?.message || err.message;
        setError(errorMsg);
        console.error("❌ Error adding import:", err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [imports],
  );

  // Fetch all imports for a user via Backend API
  const fetchUserImports = useCallback(async (userId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await importAPI.getAll();
      const importsData = Array.isArray(response) ? response : response.data || [];
      setImports(importsData);
      return importsData;
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message;
      setError(errorMsg);
      console.error("❌ Error fetching imports:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Get imports for a specific product
  const fetchProductImports = useCallback(async (productId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await importAPI.getByProductId(productId);
      const importsData = Array.isArray(response) ? response : response.data || [];
      return importsData;
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message;
      setError(errorMsg);
      console.error("❌ Error fetching product imports:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Get single import by ID
  const getImportById = useCallback(async (importId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await importAPI.getById(importId);
      return response.data || response;
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message;
      setError(errorMsg);
      console.error("❌ Error fetching import:", err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update import status via Backend API
  const updateImport = useCallback(async (importId, updateData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await importAPI.update(importId, updateData);
      const updatedImport = response.data || response;
      setImports(imports.map(i => i._id === importId ? updatedImport : i));
      return updatedImport;
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message;
      setError(errorMsg);
      console.error("❌ Error updating import:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [imports]);

  // Remove import via Backend API
  const removeImport = useCallback(async (importId) => {
    try {
      setLoading(true);
      setError(null);
      await importAPI.delete(importId);
      setImports((prev) => prev.filter((imp) => imp._id !== importId));
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message;
      setError(errorMsg);
      console.error("❌ Error removing import:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    imports,
    loading,
    error,
    addImport,
    fetchUserImports,
    fetchProductImports,
    getImportById,
    updateImport,
    removeImport,
  };
}
