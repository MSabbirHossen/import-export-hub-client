import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { motion } from "framer-motion";
import { FaArrowLeft, FaBoxOpen, FaMailBulk } from "react-icons/fa";
import { showError, showSuccess, showInfo } from "../utils/helpers";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    document.title = "Forgot Password | ImportHub";

    // Pre-fill email if passed from login page
    const prefilledEmail = searchParams.get("email");
    if (prefilledEmail) {
      setEmail(prefilledEmail);
    }
  }, [searchParams]);

  // ======================================================
  // HANDLE RESET PASSWORD
  // ======================================================

  const handleResetPassword = (e) => {
    e.preventDefault();

    if (!email) {
      showError("Please enter your email address");
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showError("Please enter a valid email address");
      return;
    }

    try {
      setLoading(true);

      // Show success message
      showSuccess("Password reset email sent to your Gmail!");
      showInfo("Redirecting to Gmail...");

      // Simulate API call delay
      setTimeout(() => {
        // Redirect to Gmail compose window with pre-filled recipient
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;
        window.open(gmailUrl, "_blank");

        // Redirect back to login after a short delay
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }, 1500);
    } catch (error) {
      showError(error.message || "An error occurred");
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
          {/* Background Glow */}
          <div className="absolute left-1/2 top-0 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-blue-100 blur-3xl opacity-50"></div>

          <div className="relative flex w-full flex-col justify-between p-14">
            {/* Logo */}
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
                <FaBoxOpen />
              </div>

              <div>
                <h2 className="text-2xl font-black">ImportHub</h2>

                <p className="text-sm text-slate-500">Global Trade Platform</p>
              </div>
            </Link>

            {/* Hero Content */}
            <div className="max-w-xl">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
              >
                Secure Password Recovery
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl font-black leading-tight"
              >
                Regain Access
                <span className="block text-blue-600">To Your Account</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-8 text-lg leading-relaxed text-slate-600"
              >
                Enter your email address and we'll help you reset your password
                securely. Follow the instructions sent to your Gmail inbox to
                regain access.
              </motion.p>

              {/* FEATURES */}
              <div className="mt-12 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-blue-100 p-3 text-blue-600">
                    <FaMailBulk />
                  </div>

                  <div>
                    <h3 className="font-bold">Email Verification</h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Secure verification link sent to your registered email.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-green-100 p-3 text-green-600">
                    <FaBoxOpen />
                  </div>

                  <div>
                    <h3 className="font-bold">Quick Recovery</h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Reset your password in just a few simple steps.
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
                Password Recovery
              </p>

              <h1 className="mt-3 text-4xl font-black">Reset Your Password</h1>

              <p className="mt-4 text-slate-600">
                Enter your email address to receive password reset instructions.
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleResetPassword} className="mt-10 space-y-6">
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
                    placeholder:text-slate-400
                    focus:border-blue-500
                    focus:ring-4 focus:ring-blue-100
                  "
                  required
                />
              </div>

              {/* RESET BUTTON */}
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
                    Processing...
                  </>
                ) : (
                  <>
                    Reset Password
                    <FaMailBulk />
                  </>
                )}
              </button>
            </form>

            {/* BACK TO LOGIN */}
            <div className="mt-8 text-center">
              <p className="text-slate-600">
                Remember your password?{" "}
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
                >
                  <FaArrowLeft className="text-sm" />
                  Back to Login
                </Link>
              </p>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
