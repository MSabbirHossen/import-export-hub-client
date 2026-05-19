// Context provider for user authentication
// Manages user login state and provides auth functions throughout the app
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { auth, db } from "../config/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { userAPI } from "../utils/api";
import { normalizeRole } from "../utils/roleUtils";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const syncAuthenticatedUser = async (firebaseUser) => {
    if (!firebaseUser) {
      setUser(null);
      return null;
    }

    try {
      await firebaseUser.getIdToken(true);

      const response = await userAPI.getFirebaseProfile();
      const profile = response?.data || {};

      const mergedUser = {
        ...firebaseUser,
        ...profile,
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: profile.displayName || firebaseUser.displayName,
        photoURL: profile.photoURL || firebaseUser.photoURL,
        role:
          normalizeRole(profile.role || firebaseUser.role) || "importer",
      };

      setUser(mergedUser);
      return mergedUser;
    } catch (err) {
      const fallbackUser = {
        ...firebaseUser,
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName,
        photoURL: firebaseUser.photoURL,
        role: normalizeRole(firebaseUser.role) || "importer",
      };

      setUser(fallbackUser);
      return fallbackUser;
    }
  };

  // Monitor auth state changes in real-time
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (currentUser) {
          await syncAuthenticatedUser(currentUser);
        } else {
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  // Force a refresh of the current authenticated user (re-sync from backend)
  const refreshUser = async () => {
    try {
      if (auth.currentUser) {
        return await syncAuthenticatedUser(auth.currentUser);
      }
      return null;
    } catch (err) {
      console.error("Failed to refresh user:", err);
      return null;
    }
  };

  // Register new user with email and password
  const register = async (
    email,
    password,
    name,
    photoURL,
    role = "importer",
  ) => {
    try {
      setError(null);
      // Validate password: min 6 chars, 1 uppercase, 1 lowercase
      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters long");
      }
      if (!/[A-Z]/.test(password)) {
        throw new Error("Password must contain at least one uppercase letter");
      }
      if (!/[a-z]/.test(password)) {
        throw new Error("Password must contain at least one lowercase letter");
      }

      // Create user account
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      // Update user profile with name and photo
      await updateProfile(result.user, {
        displayName: name,
        photoURL: photoURL,
      });

      // Save user data to Firestore
      const normalizedRole = normalizeRole(role) || "importer";

      await setDoc(doc(db, "users", result.user.uid), {
        uid: result.user.uid,
        email: email,
        name: name,
        photoURL: photoURL,
        role: normalizedRole,
        createdAt: new Date(),
      });

      // Ensure token is issued and ready before calling backend
      await result.user.getIdToken(true);

      await userAPI.register({
        displayName: name,
        photoURL,
        role: normalizedRole,
      });

      return syncAuthenticatedUser(result.user);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Login user with email and password
  const login = async (email, password) => {
    try {
      setError(null);
      const result = await signInWithEmailAndPassword(auth, email, password);
      return syncAuthenticatedUser(result.user);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Google Sign-In
  const loginWithGoogle = async () => {
    try {
      setError(null);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if user exists in Firestore, if not create
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          email: user.email,
          name: user.displayName,
          photoURL: user.photoURL,
          role: "importer",
          createdAt: new Date(),
        });
      }

      const existingRole =
        normalizeRole(userDoc.exists() ? userDoc.data()?.role : null) ||
        "importer";

      // Ensure token is issued and ready before calling backend
      await user.getIdToken(true);

      await userAPI.register({
        displayName: user.displayName,
        photoURL: user.photoURL,
        role: existingRole,
      });

      return syncAuthenticatedUser(user);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Logout user
  const logout = async () => {
    try {
      setError(null);
      await signOut(auth);
      setUser(null);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        register,
        login,
        logout,
        loginWithGoogle,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use AuthContext
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
