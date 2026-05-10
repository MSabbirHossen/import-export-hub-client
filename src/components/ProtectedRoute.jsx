// ProtectedRoute - Clean Urban / Cyber Blue auth guard
import React from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Loading state (theme-consistent UI)
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-base-100">
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="mt-4 text-sm text-base-content/60">
          Verifying access...
        </p>
      </div>
    );
  }

  // Not authenticated → redirect to login with return path
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  // Authorized
  return children;
}