import { Link, Navigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";
import { hasAnyRole } from "../utils/roles";
import { ErrorNote, Spinner } from "./Feedback";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, loading, refreshUser } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;

  if (allowedRoles.length > 0 && user.profileError) {
    return (
      <main className="wrap page">
        <ErrorNote
          error={{ message: "Your account details didn't load." }}
          onRetry={refreshUser}
        />
      </main>
    );
  }

  if (allowedRoles.length > 0 && !hasAnyRole(user, allowedRoles)) {
    const need = allowedRoles.includes("exporter") ? "exporting" : "importing";
    return (
      <main className="wrap page">
        <h1 className="title">Your account isn&apos;t set up for {need}</h1>
        <p className="mt-3 max-w-prose text-muted">
          You can turn it on in your profile. It takes effect right away.
        </p>
        <Link to="/my-profile" className="btn btn-primary mt-6">
          Open profile
        </Link>
      </main>
    );
  }

  return children;
}
