// Login page - user authentication with email/password and Google OAuth
import React, { useState, useEffect } from "react";
import { useNavigate, Link, useSearchParams } from "react-router";
import { useAuth } from "../context/AuthContext";
import { showError, showSuccess } from "../utils/helpers";
import { FaGoogle } from "react-icons/fa";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    document.title = "Login - Import Export Hub";
  }, []);

  // Handle email/password login
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      showError("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      await login(email, password);
      showSuccess("Login successful!");

      // Redirect to intended route or home
      const from = searchParams.get("from") || "/";
      navigate(from);
    } catch (error) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle Google Sign-In
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      await loginWithGoogle();
      showSuccess("Google login successful!");

      const from = searchParams.get("from") || "/";
      navigate(from);
    } catch (error) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 py-12 px-4">
      <div className="card w-full max-w-md bg-base-100 shadow-lg">
        <div className="card-body">
          {/* Header */}
          <h2 className="card-title text-2xl font-bold">Login to ImportHub</h2>
          <p className="text-gray-500">Sign in to your account to continue</p>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Field */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Email</span>
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input input-bordered"
                required
              />
            </div>

            {/* Password Field */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Password</span>
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input input-bordered"
                required
              />
              <label className="label">
                <a href="#" className="label-text-alt link link-hover">
                  Forgot password?
                </a>
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="divider my-2">OR</div>

          {/* Google Login Button */}
          <button
            onClick={handleGoogleLogin}
            className="btn btn-outline w-full gap-2"
            disabled={loading}
          >
            <FaGoogle /> Sign in with Google
          </button>

          {/* Register Link */}
          <p className="text-center text-gray-600">
            Don't have an account?{" "}
            <Link to="/register" className="link link-primary font-semibold">
              Create one here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
