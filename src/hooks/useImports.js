// Custom hook for managing user imports
// Provides functions to add, fetch, and remove imports via Backend API
import { useState, useCallback } from "react";
import { importAPI } from "../utils/api";

const getApiErrorMessage = (err, fallback = "Something went wrong") =>
  err.response?.data?.message || err.message || fallback;

const getResponseData = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data)) return response.data;
  return [];
};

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
        setImports((prev) => [newImport, ...prev]);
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
  const fetchUserImports = useCallback(async (page = 1, limit = 10) => {
    try {
      setLoading(true);
      setError(null);
      const response = await importAPI.getAll(page, limit);
      const importsData = getResponseData(response);
      setImports(importsData);
      return importsData;
    } catch (err) {
      const errorMsg = getApiErrorMessage(err, "Error fetching imports");
      setError(errorMsg);
      console.error("❌ Error fetching imports:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch all imports for a user by walking all pages
  const fetchAllUserImports = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const pageSize = 100;
      let currentPage = 1;
      let collectedImports = [];
      let totalPages = 1;

      while (currentPage <= totalPages) {
        const response = await importAPI.getAll(currentPage, pageSize);
        const pageImports = getResponseData(response);

        collectedImports = collectedImports.concat(pageImports);

        const pagination = response?.pagination;
        totalPages = pagination?.pages || currentPage;

        if (!pagination || pageImports.length < pageSize) {
          break;
        }

        currentPage += 1;
      }

      setImports(collectedImports);
      return collectedImports;
    } catch (err) {
      const errorMsg = getApiErrorMessage(err, "Error fetching imports");
      setError(errorMsg);
      console.error("❌ Error fetching all imports:", err);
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
      const importsData = getResponseData(response);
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
      setImports((prev) =>
        prev.map((i) => (i._id === importId ? updatedImport : i)),
      );
      return updatedImport;
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message;
      setError(errorMsg);
      console.error("❌ Error updating import:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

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
    fetchAllUserImports,
    fetchProductImports,
    getImportById,
    updateImport,
    removeImport,
  };
}
