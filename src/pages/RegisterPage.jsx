import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";

import { motion } from "framer-motion";

import {
  FaArrowRight,
  FaBoxOpen,
  FaCheck,
  FaGlobe,
  FaGoogle,
  FaLock,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

import { showError, showSuccess, validatePassword } from "../utils/helpers";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [passwordErrors, setPasswordErrors] = useState({});

  const { register, loginWithGoogle } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.title = "Create Account | ImportHub";
  }, []);

  // ======================================================
  // PASSWORD VALIDATION
  // ======================================================

  const handlePasswordChange = (e) => {
    const pwd = e.target.value;

    setPassword(pwd);

    if (pwd) {
      const validation = validatePassword(pwd);

      setPasswordErrors(validation.errors);
    } else {
      setPasswordErrors({});
    }
  };

  // ======================================================
  // REGISTER
  // ======================================================

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      showError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      showError("Passwords do not match");
      return;
    }

    const validation = validatePassword(password);

    if (!validation.isValid) {
      showError("Password does not meet requirements");
      return;
    }

    try {
      setLoading(true);

      await register(email, password, name, photoURL);

      showSuccess("Registration successful!");

      const from = location.state?.from?.pathname || "/";
      navigate(from, { replace: true });
    } catch (error) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // GOOGLE REGISTER
  // ======================================================

  const handleGoogleRegister = async () => {
    try {
      setLoading(true);

      await loginWithGoogle();

      showSuccess("Google registration successful!");

      const from = location.state?.from?.pathname || "/";
      navigate(from, { replace: true });
    } catch (error) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* ================================================= */}
        {/* LEFT SIDE */}
        {/* ================================================= */}

        <section className="relative hidden overflow-hidden border-r border-slate-200 bg-white lg:flex">
          {/* Glow */}
          <div className="absolute left-1/2 top-0 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-blue-100 blur-3xl opacity-50"></div>

          <div className="relative flex w-full flex-col justify-between p-14">
            {/* LOGO */}
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
                <FaBoxOpen />
              </div>

              <div>
                <h2 className="text-2xl font-black">ImportHub</h2>

                <p className="text-sm text-slate-500">Global Trade Platform</p>
              </div>
            </Link>

            {/* CONTENT */}
            <div className="max-w-xl">
              <motion.p
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="mb-5 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
              >
                Join the Future of Trade
              </motion.p>

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{ delay: 0.1 }}
                className="text-5xl font-black leading-tight"
              >
                Build Your
                <span className="block text-blue-600">Global Business</span>
              </motion.h1>

              <motion.p
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{ delay: 0.2 }}
                className="mt-8 text-lg leading-relaxed text-slate-600"
              >
                Start selling internationally, connect with trusted buyers, and
                expand your trade network.
              </motion.p>

              {/* FEATURES */}
              <div className="mt-12 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-blue-100 p-3 text-blue-600">
                    <FaGlobe />
                  </div>

                  <div>
                    <h3 className="font-bold">International Reach</h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Reach thousands of buyers across global markets.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-blue-100 p-3 text-blue-600">
                    <FaLock />
                  </div>

                  <div>
                    <h3 className="font-bold">Safe & Secure</h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Protected authentication and secure transactions.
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
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
                <FaBoxOpen />
              </div>

              <div>
                <h2 className="text-2xl font-black">ImportHub</h2>

                <p className="text-sm text-slate-500">Global Trade Platform</p>
              </div>
            </Link>

            {/* HEADER */}
            <div>
              <p className="font-semibold uppercase tracking-[0.2em] text-blue-600">
                Create Account
              </p>

              <h1 className="mt-3 text-4xl font-black">Join ImportHub today</h1>

              <p className="mt-4 text-slate-600">
                Create your account and start trading globally.
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleRegister} className="mt-10 space-y-6">
              {/* NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="
                    w-full rounded-2xl border border-slate-300
                    bg-white px-5 py-4
                    outline-none transition
                    focus:border-blue-500
                    focus:ring-4 focus:ring-blue-100
                  "
                  required
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="
                    w-full rounded-2xl border border-slate-300
                    bg-white px-5 py-4
                    outline-none transition
                    focus:border-blue-500
                    focus:ring-4 focus:ring-blue-100
                  "
                  required
                />
              </div>

              {/* PHOTO */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Profile Photo URL
                </label>

                <input
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  className="
                    w-full rounded-2xl border border-slate-300
                    bg-white px-5 py-4
                    outline-none transition
                    focus:border-blue-500
                    focus:ring-4 focus:ring-blue-100
                  "
                />

                <p className="mt-2 text-sm text-slate-500">
                  Optional profile image
                </p>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Create a strong password"
                  value={password}
                  onChange={handlePasswordChange}
                  className="
                    w-full rounded-2xl border border-slate-300
                    bg-white px-5 py-4
                    outline-none transition
                    focus:border-blue-500
                    focus:ring-4 focus:ring-blue-100
                  "
                  required
                />

                {/* PASSWORD RULES */}
                {password && (
                  <div className="mt-4 space-y-3 rounded-2xl border border-slate-200 bg-slate-100 p-5">
                    <div
                      className={`flex items-center gap-3 text-sm ${
                        passwordErrors.minLength
                          ? "text-red-500"
                          : "text-emerald-600"
                      }`}
                    >
                      <FaCheck />
                      Minimum 6 characters
                    </div>

                    <div
                      className={`flex items-center gap-3 text-sm ${
                        passwordErrors.uppercase
                          ? "text-red-500"
                          : "text-emerald-600"
                      }`}
                    >
                      <FaCheck />
                      One uppercase letter
                    </div>

                    <div
                      className={`flex items-center gap-3 text-sm ${
                        passwordErrors.lowercase
                          ? "text-red-500"
                          : "text-emerald-600"
                      }`}
                    >
                      <FaCheck />
                      One lowercase letter
                    </div>
                  </div>
                )}
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="
                    w-full rounded-2xl border border-slate-300
                    bg-white px-5 py-4
                    outline-none transition
                    focus:border-blue-500
                    focus:ring-4 focus:ring-blue-100
                  "
                  required
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="
                  flex w-full items-center justify-center gap-2
                  rounded-2xl bg-slate-900
                  px-6 py-4
                  font-semibold text-white
                  transition hover:bg-slate-800
                  disabled:cursor-not-allowed
                  disabled:opacity-70
                "
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <FaArrowRight />
                  </>
                )}
              </button>
            </form>

            {/* DIVIDER */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>

              <div className="relative flex justify-center">
                <span className="bg-slate-50 px-4 text-sm text-slate-500">
                  Or continue with
                </span>
              </div>
            </div>

            {/* GOOGLE */}
            <button
              onClick={handleGoogleRegister}
              disabled={loading}
              className="
                flex w-full items-center justify-center gap-3
                rounded-2xl border border-slate-300
                bg-white px-6 py-4
                font-semibold text-slate-700
                transition hover:bg-slate-100
              "
            >
              <FaGoogle className="text-lg" />
              Sign up with Google
            </button>

            {/* FOOTER */}
            <p className="mt-10 text-center text-slate-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-blue-600 hover:text-blue-700"
              >
                Sign In
              </Link>
            </p>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
