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
import { userAPI } from "../utils/api";
import { showError, showSuccess } from "../utils/helpers";

export default function UpdateProfilePage() {
  const { user, loading: authLoading, refreshUser } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [role, setRole] = useState("importer");
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    document.title = "Update Profile | ImportHub";

    // Pre-fill form with current user data
    if (user) {
      setName(user?.displayName || "");
      setPhotoURL(user?.photoURL || "");
      setImagePreview(user?.photoURL || "");
      setRole(user?.role || "importer");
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
        role,
      });

      // Sync with backend API so server-side user record also updates
      try {
        await userAPI.updateProfile({
          displayName: name.trim(),
          photoURL: photoURL.trim(),
          role,
        });
      } catch (err) {
        console.warn("Failed to sync profile with backend:", err);
      }

      // Refresh local auth/profile state
      try {
        await refreshUser();
      } catch (err) {
        // ignore
      }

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
    <main className="min-h-screen bg-base-100 py-12 text-base-content">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* BACK BUTTON */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => {
            if (window.history.length > 2) navigate(-1);
            else navigate("/my-profile");
          }}
          className="mb-8 flex items-center gap-2 text-base-content/70 transition hover:text-base-content"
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
          <div className="overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-lg">
            {/* HEADER */}
            <div className="flex h-32 items-end bg-linear-to-r from-primary to-secondary p-8">
              <h1 className="flex items-center gap-2 text-3xl font-black text-primary-content">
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
                  <label
                    htmlFor="profile-name"
                    className="mb-3 flex items-center gap-2 text-sm font-semibold text-base-content/70"
                  >
                    <FaUser className="text-blue-600" />
                    Full Name
                  </label>

                  <input
                    id="profile-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="auth-input w-full rounded-2xl border border-base-300 bg-base-100 px-5 py-4 outline-none transition placeholder:text-base-content/40 focus:border-primary focus:ring-4 focus:ring-primary/10"
                    required
                  />
                </div>

                {/* PHOTO URL FIELD */}
                <div>
                  <label
                    htmlFor="profile-photo-url"
                    className="mb-3 flex items-center gap-2 text-sm font-semibold text-base-content/70"
                  >
                    <FaImage className="text-blue-600" />
                    Photo URL
                  </label>

                  <input
                    id="profile-photo-url"
                    type="url"
                    placeholder="Enter photo URL (e.g., https://example.com/photo.jpg)"
                    value={photoURL}
                    onChange={handlePhotoURLChange}
                    className="auth-input w-full rounded-2xl border border-base-300 bg-base-100 px-5 py-4 outline-none transition placeholder:text-base-content/40 focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                  <p className="mt-2 text-sm text-base-content/60">
                    Provide a direct link to an image (JPG, PNG, etc.)
                  </p>
                </div>

                {/* ROLE SELECTION */}
                <div>
                  <span className="mb-3 block text-sm font-semibold text-base-content/70">
                    Account Role
                  </span>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-base-300 bg-base-100 px-4 py-4 transition hover:border-primary/40">
                      <input
                        type="radio"
                        name="role"
                        value="importer"
                        checked={role === "importer"}
                        onChange={(e) => setRole(e.target.value)}
                        className="radio radio-primary"
                      />
                      <span>
                        <span className="block font-semibold">Importer</span>
                        <span className="text-sm text-base-content/60">
                          Buy and import products
                        </span>
                      </span>
                    </label>

                    <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-base-300 bg-base-100 px-4 py-4 transition hover:border-primary/40">
                      <input
                        type="radio"
                        name="role"
                        value="exporter"
                        checked={role === "exporter"}
                        onChange={(e) => setRole(e.target.value)}
                        className="radio radio-primary"
                      />
                      <span>
                        <span className="block font-semibold">Exporter</span>
                        <span className="text-sm text-base-content/60">
                          List and manage products
                        </span>
                      </span>
                    </label>
                  </div>
                </div>

                {/* UPDATE BUTTON */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 font-semibold disabled:cursor-not-allowed disabled:opacity-70"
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
          className="mx-auto mt-8 max-w-2xl rounded-2xl border border-warning/20 bg-warning/10 p-6"
        >
          <div className="flex gap-4">
            <FaImage className="mt-1 shrink-0 text-xl text-warning" />
            <div>
              <h3 className="mb-2 font-semibold text-base-content">
                Photo URL Tips
              </h3>
              <ul className="list-inside list-disc space-y-1 text-sm text-base-content/70">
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
