import React, { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { FaUser, FaEdit, FaArrowLeft, FaCamera } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

export default function MyProfilePage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "My Profile | ImportHub";
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base-100">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base-100">
        <div className="text-center">
          <p className="mb-4 text-lg text-slate-600">
            Please log in to view your profile
          </p>
          <button
            onClick={() => navigate("/login")}
            className="btn btn-primary"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-base-100 py-12 text-base-content">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* BACK BUTTON */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-base-content/70 transition hover:text-base-content"
        >
          <FaArrowLeft />
          Back
        </motion.button>

        {/* PROFILE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-2xl"
        >
          <div className="overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-lg">
            {/* PROFILE HEADER BACKGROUND */}
            <div className="h-32 bg-gradient-to-r from-primary to-secondary"></div>

            {/* PROFILE CONTENT */}
            <div className="px-6 sm:px-8 pb-8 sm:pb-10">
              {/* PROFILE PICTURE */}
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6 -mt-16 mb-8">
                <div className="relative">
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user?.displayName || "User"}
                      className="h-32 w-32 rounded-2xl border-4 border-base-100 object-cover shadow-lg"
                    />
                  ) : (
                    <div className="flex h-32 w-32 items-center justify-center rounded-2xl border-4 border-base-100 bg-base-200 shadow-lg">
                      <FaCamera className="text-3xl text-base-content/40" />
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <h1 className="text-3xl font-black text-base-content">
                    {user?.displayName || "User"}
                  </h1>
                  <p className="mt-1 text-base-content/70">{user?.email}</p>
                </div>
              </div>

              {/* ROLE BADGE */}
              <div className="mb-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-base-200 px-3 py-1 text-sm font-semibold text-base-content">
                  Role:
                  <span className="font-black">
                    {user?.role
                      ? String(user.role).charAt(0).toUpperCase() +
                        String(user.role).slice(1)
                      : "Not set"}
                  </span>
                </span>
              </div>

              {/* PROFILE INFO */}
              <div className="space-y-6 mb-8">
                {/* NAME */}
                <div className="border-b border-base-300 pb-6">
                  <label className="mb-2 block text-sm font-semibold text-base-content/70">
                    Full Name
                  </label>
                  <p className="text-lg text-base-content">
                    {user?.displayName || "Not provided"}
                  </p>
                </div>

                {/* EMAIL */}
                <div className="border-b border-base-300 pb-6">
                  <label className="mb-2 block text-sm font-semibold text-base-content/70">
                    Email Address
                  </label>
                  <p className="text-lg text-base-content">{user?.email}</p>
                </div>

                {/* PHOTO URL */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-base-content/70">
                    Photo URL
                  </label>
                  <p className="text-lg break-all text-base-content">
                    {user?.photoURL ? (
                      <a
                        href={user.photoURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary underline hover:opacity-80"
                      >
                        {user.photoURL}
                      </a>
                    ) : (
                      "Not provided"
                    )}
                  </p>
                </div>
              </div>

              {/* UPDATE BUTTON */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/update-profile")}
                className="
                  flex w-full items-center justify-center gap-3
                  rounded-2xl bg-primary
                  px-6 py-4
                  font-semibold text-primary-content
                  transition hover:opacity-90
                  shadow-lg hover:shadow-xl
                "
              >
                <FaEdit />
                Update Profile
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* INFO BOX */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-8 max-w-2xl rounded-2xl border border-primary/20 bg-primary/10 p-6"
        >
          <div className="flex gap-4">
            <FaUser className="mt-1 flex-shrink-0 text-xl text-primary" />
            <div>
              <h3 className="mb-2 font-semibold text-base-content">
                Profile Information
              </h3>
              <p className="text-sm text-base-content/70">
                Keep your profile information up to date to ensure accurate
                communication with other traders on the platform.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
