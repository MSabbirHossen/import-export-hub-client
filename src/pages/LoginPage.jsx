import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";

import { motion } from "framer-motion";

import {
  FaArrowRight,
  FaBoxOpen,
  FaGlobe,
  FaGoogle,
  FaLock,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";
import { showError, showSuccess } from "../utils/helpers";

const inputClass =
  "auth-input w-full rounded-2xl border border-base-300 bg-base-100 px-5 py-4 outline-none transition placeholder:text-base-content/40 focus:border-primary focus:ring-4 focus:ring-primary/10";

const getRedirectPath = (state) => {
  const from = state?.from;

  if (!from) return "/";

  return `${from.pathname || "/"}${from.search || ""}${from.hash || ""}`;
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, loginWithGoogle } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.title = "Login | ImportHub";
  }, []);

  // ======================================================
  // EMAIL LOGIN
  // ======================================================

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

      const from = getRedirectPath(location.state);
      navigate(from, { replace: true });
    } catch (error) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // GOOGLE LOGIN
  // ======================================================

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      await loginWithGoogle();

      showSuccess("Google login successful!");

      const from = getRedirectPath(location.state);
      navigate(from, { replace: true });
    } catch (error) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-base-100 text-base-content">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* ================================================= */}
        {/* LEFT SIDE */}
        {/* ================================================= */}

        <section className="relative hidden overflow-hidden border-r border-base-300 bg-base-200 lg:flex">
          {/* Background Glow */}
          <div className="absolute left-1/2 top-0 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl opacity-50"></div>

          <div className="relative flex w-full flex-col justify-between p-14 text-base-content">
            {/* Logo */}
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-content">
                <FaBoxOpen />
              </div>

              <div>
                <h2 className="text-2xl font-black">ImportHub</h2>

                <p className="text-sm text-base-content/60">
                  Global Trade Platform
                </p>
              </div>
            </Link>

            {/* Hero Content */}
            <div className="max-w-xl">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary"
              >
                Trusted International Marketplace
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl font-black leading-tight text-base-content"
              >
                Trade Globally
                <span className="block text-primary">With Confidence</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-8 text-lg leading-relaxed text-base-content/70"
              >
                Connect with verified buyers and suppliers worldwide using a
                secure, modern import-export marketplace.
              </motion.p>

              {/* FEATURES */}
              <div className="mt-12 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-primary/10 p-3 text-primary">
                    <FaGlobe />
                  </div>

                  <div>
                    <h3 className="font-bold">Global Marketplace</h3>

                    <p className="mt-1 text-sm text-base-content/60">
                      Access buyers and suppliers from over 50 countries.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-primary/10 p-3 text-primary">
                    <FaLock />
                  </div>

                  <div>
                    <h3 className="font-bold">Secure Authentication</h3>

                    <p className="mt-1 text-sm text-base-content/60">
                      Protected login and secure trading environment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================= */}
        {/* RIGHT SIDE */}
        {/* ================================================= */}

        <section className="flex items-center justify-center px-4 py-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md"
          >
            {/* MOBILE LOGO */}
            <Link to="/" className="mb-10 flex items-center gap-3 lg:hidden">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-content">
                <FaBoxOpen />
              </div>

              <div>
                <h2 className="text-2xl font-black">ImportHub</h2>

                <p className="text-sm text-base-content/60">
                  Global Trade Platform
                </p>
              </div>
            </Link>

            {/* HEADER */}
            <div>
              <p className="font-semibold uppercase tracking-[0.2em] text-primary">
                Welcome Back
              </p>

              <h1 className="mt-3 text-4xl font-black text-base-content">
                Sign in to your account
              </h1>

              <p className="mt-4 text-base-content/70">
                Continue managing your products and international trade
                business.
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleLogin} className="mt-10 space-y-6">
              {/* EMAIL */}
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email Address
                </label>

                <input
                  id="login-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                  required
                />
              </div>

              {/* PASSWORD */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="text-sm font-semibold"
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/forgot-password?email=${encodeURIComponent(email)}`,
                      )
                    }
                    className="text-sm font-medium text-primary hover:opacity-80"
                  >
                    Forgot Password?
                  </button>
                </div>

                <input
                  id="login-password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                  required
                />
              </div>

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full rounded-2xl px-6 py-4 text-base font-semibold disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Signing In...
                  </>
                ) : (
                  <>
                    Sign In
                    <FaArrowRight />
                  </>
                )}
              </button>
            </form>

            {/* DIVIDER */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-base-300"></div>
              </div>

              <div className="relative flex justify-center">
                <span className="bg-base-100 px-4 text-sm text-base-content/60">
                  Or continue with
                </span>
              </div>
            </div>

            {/* GOOGLE */}
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="btn btn-outline w-full rounded-2xl px-6 py-4 text-base font-semibold"
            >
              <FaGoogle className="text-lg" />
              Sign in with Google
            </button>

            {/* FOOTER */}
            <p className="mt-10 text-center text-base-content/70">
              Don&apos;t have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-primary hover:opacity-80"
              >
                Create Account
              </Link>
            </p>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
