// Custom hook for managing user imports
// Provides functions to add, fetch, and remove imports from Firestore
import { useState, useCallback } from "react";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
  orderBy,
} from "firebase/firestore";
import { db } from "../config/firebase";

export function useImports() {
  const [imports, setImports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Add product to user's imports
  const addImport = useCallback(
    async (userId, productId, productData, quantity) => {
      try {
        setLoading(true);
        setError(null);
        const docRef = await addDoc(collection(db, "imports"), {
          userId,
          productId,
          productData,
          quantity,
          createdAt: new Date(),
        });
        return {
          id: docRef.id,
          userId,
          productId,
          productData,
          quantity,
          createdAt: new Date(),
        };
      } catch (err) {
        setError(err.message);
        console.error("Error adding import:", err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  // Fetch all imports for a user
  const fetchUserImports = useCallback(async (userId) => {
    try {
      setLoading(true);
      setError(null);
      const q = query(
        collection(db, "imports"),
        where("userId", "==", userId),
        orderBy("createdAt", "desc"),
      );
      const snapshot = await getDocs(q);
      const importsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setImports(importsData);
      return importsData;
    } catch (err) {
      setError(err.message);
      console.error("Error fetching imports:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Remove import from user's imports
  const removeImport = useCallback(async (importId) => {
    try {
      setLoading(true);
      setError(null);
      await deleteDoc(doc(db, "imports", importId));
      setImports((prev) => prev.filter((imp) => imp.id !== importId));
    } catch (err) {
      setError(err.message);
      console.error("Error removing import:", err);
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
    removeImport,
  };
}
