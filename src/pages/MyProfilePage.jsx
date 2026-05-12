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
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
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
    <main className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* BACK BUTTON */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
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
          <div className="rounded-3xl bg-white shadow-lg overflow-hidden">
            {/* PROFILE HEADER BACKGROUND */}
            <div className="h-32 bg-gradient-to-r from-blue-500 to-blue-600"></div>

            {/* PROFILE CONTENT */}
            <div className="px-6 sm:px-8 pb-8 sm:pb-10">
              {/* PROFILE PICTURE */}
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6 -mt-16 mb-8">
                <div className="relative">
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user?.displayName || "User"}
                      className="w-32 h-32 rounded-2xl border-4 border-white object-cover shadow-lg"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-2xl border-4 border-white bg-slate-200 flex items-center justify-center shadow-lg">
                      <FaCamera className="text-3xl text-slate-400" />
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <h1 className="text-3xl font-black text-slate-900">
                    {user?.displayName || "User"}
                  </h1>
                  <p className="text-slate-600 mt-1">{user?.email}</p>
                </div>
              </div>

              {/* PROFILE INFO */}
              <div className="space-y-6 mb-8">
                {/* NAME */}
                <div className="border-b border-slate-200 pb-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name
                  </label>
                  <p className="text-lg text-slate-900">
                    {user?.displayName || "Not provided"}
                  </p>
                </div>

                {/* EMAIL */}
                <div className="border-b border-slate-200 pb-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email Address
                  </label>
                  <p className="text-lg text-slate-900">{user?.email}</p>
                </div>

                {/* PHOTO URL */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Photo URL
                  </label>
                  <p className="text-lg text-slate-900 break-all">
                    {user?.photoURL ? (
                      <a
                        href={user.photoURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 underline"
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
                  w-full flex items-center justify-center gap-3
                  rounded-2xl bg-blue-600
                  px-6 py-4
                  font-semibold text-white
                  transition hover:bg-blue-700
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
          className="mx-auto max-w-2xl mt-8 rounded-2xl bg-blue-50 border border-blue-200 p-6"
        >
          <div className="flex gap-4">
            <FaUser className="text-blue-600 text-xl mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">
                Profile Information
              </h3>
              <p className="text-sm text-blue-800">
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
