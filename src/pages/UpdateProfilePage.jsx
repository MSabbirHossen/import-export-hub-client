import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaBoxOpen,
  FaImage,
  FaUser,
  FaCheck,
} from "react-icons/fa";
import { updateProfile } from "firebase/auth";
import { auth, db } from "../config/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { showError, showSuccess } from "../utils/helpers";

export default function UpdateProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    document.title = "Update Profile | ImportHub";

    // Pre-fill form with current user data
    if (user) {
      setName(user?.displayName || "");
      setPhotoURL(user?.photoURL || "");
      setImagePreview(user?.photoURL || "");
    }
  }, [user]);

  // ======================================================
  // HANDLE IMAGE URL CHANGE
  // ======================================================

  const handlePhotoURLChange = (e) => {
    const url = e.target.value;
    setPhotoURL(url);

    // Update preview if it's a valid URL
    if (url) {
      setImagePreview(url);
    } else {
      setImagePreview("");
    }
  };

  // ======================================================
  // HANDLE FORM SUBMISSION
  // ======================================================

  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      showError("Please enter your name");
      return;
    }

    if (name.trim().length < 2) {
      showError("Name must be at least 2 characters long");
      return;
    }

    // Validate photo URL if provided
    if (photoURL.trim()) {
      try {
        new URL(photoURL);
      } catch {
        showError("Please enter a valid photo URL");
        return;
      }
    }

    try {
      setLoading(true);

      // Update Firebase Auth profile
      await updateProfile(auth.currentUser, {
        displayName: name.trim(),
        photoURL: photoURL.trim(),
      });

      // Update Firestore document
      await updateDoc(doc(db, "users", user.uid), {
        name: name.trim(),
        photoURL: photoURL.trim(),
      });

      showSuccess("Profile updated successfully!");

      // Redirect to profile page after a short delay
      setTimeout(() => {
        navigate("/my-profile");
      }, 1500);
    } catch (error) {
      showError(error.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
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
            Please log in to update your profile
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
          onClick={() => navigate("/my-profile")}
          className="mb-8 flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
        >
          <FaArrowLeft />
          Back to Profile
        </motion.button>

        {/* UPDATE FORM */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-2xl"
        >
          <div className="rounded-3xl bg-white shadow-lg overflow-hidden">
            {/* HEADER */}
            <div className="h-32 bg-gradient-to-r from-blue-500 to-blue-600 flex items-end p-8">
              <h1 className="text-3xl font-black text-white flex items-center gap-2">
                <FaUser /> Update Your Profile
              </h1>
            </div>

            {/* FORM CONTENT */}
            <div className="p-8">
              <form onSubmit={handleUpdateProfile} className="space-y-8">
                {/* IMAGE PREVIEW */}
                {imagePreview && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex justify-center mb-8"
                  >
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Profile Preview"
                        className="w-40 h-40 rounded-2xl object-cover border-4 border-blue-200 shadow-lg"
                        onError={() => {
                          showError("Invalid image URL - preview not loaded");
                          setImagePreview("");
                        }}
                      />
                      <div className="absolute bottom-2 right-2 bg-blue-600 text-white p-2 rounded-full">
                        <FaImage />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* NAME FIELD */}
                <div>
                  <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <FaUser className="text-blue-600" />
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
                      placeholder:text-slate-400
                      focus:border-blue-500
                      focus:ring-4 focus:ring-blue-100
                    "
                    required
                  />
                </div>

                {/* PHOTO URL FIELD */}
                <div>
                  <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <FaImage className="text-blue-600" />
                    Photo URL
                  </label>

                  <input
                    type="url"
                    placeholder="Enter photo URL (e.g., https://example.com/photo.jpg)"
                    value={photoURL}
                    onChange={handlePhotoURLChange}
                    className="
                      w-full rounded-2xl border border-slate-300
                      bg-white px-5 py-4
                      outline-none transition
                      placeholder:text-slate-400
                      focus:border-blue-500
                      focus:ring-4 focus:ring-blue-100
                    "
                  />
                  <p className="mt-2 text-sm text-slate-500">
                    Provide a direct link to an image (JPG, PNG, etc.)
                  </p>
                </div>

                {/* UPDATE BUTTON */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="
                    flex w-full items-center justify-center gap-2
                    rounded-2xl bg-blue-600
                    px-6 py-4
                    font-semibold text-white
                    transition hover:bg-blue-700
                    disabled:cursor-not-allowed
                    disabled:opacity-70
                    shadow-lg hover:shadow-xl
                  "
                >
                  {loading ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Updating...
                    </>
                  ) : (
                    <>
                      <FaCheck />
                      Update Information
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </div>
        </motion.div>

        {/* INFO BOX */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto max-w-2xl mt-8 rounded-2xl bg-amber-50 border border-amber-200 p-6"
        >
          <div className="flex gap-4">
            <FaImage className="text-amber-600 text-xl mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-amber-900 mb-2">
                Photo URL Tips
              </h3>
              <ul className="text-sm text-amber-800 space-y-1 list-disc list-inside">
                <li>
                  Use direct image links (URLs ending in .jpg, .png, etc.)
                </li>
                <li>Recommended image size: at least 400x400 pixels</li>
                <li>Supported formats: JPG, PNG, GIF, WebP</li>
                <li>Keep file size under 5MB for best performance</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
