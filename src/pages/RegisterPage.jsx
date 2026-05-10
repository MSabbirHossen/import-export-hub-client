// Register page - new user signup with validation
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import { showError, showSuccess, validatePassword } from "../utils/helpers";
import { FaGoogle } from "react-icons/fa";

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

  useEffect(() => {
    document.title = "Register - Import Export Hub";
  }, []);

  // Validate password when it changes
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

  // Handle registration
  const handleRegister = async (e) => {
    e.preventDefault();

    // Validation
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
      navigate("/");
    } catch (error) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle Google Sign-In
  const handleGoogleRegister = async () => {
    try {
      setLoading(true);
      await loginWithGoogle();
      showSuccess("Google registration successful!");
      navigate("/");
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
          <h2 className="card-title text-2xl font-bold">Create Your Account</h2>
          <p className="text-gray-500">Join ImportHub today</p>

          <form onSubmit={handleRegister} className="space-y-4">
            {/* Name Field */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Full Name</span>
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input input-bordered"
                required
              />
            </div>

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

            {/* Photo URL Field */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Photo URL</span>
              </label>
              <input
                type="url"
                placeholder="https://example.com/photo.jpg"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                className="input input-bordered"
              />
              <label className="label">
                <span className="label-text-alt">
                  Optional: Link to your profile picture
                </span>
              </label>
            </div>

            {/* Password Field */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Password</span>
              </label>
              <input
                type="password"
                placeholder="Create a strong password"
                value={password}
                onChange={handlePasswordChange}
                className="input input-bordered"
                required
              />
              {/* Password Requirements */}
              {password && (
                <div className="mt-2 p-2 bg-base-200 rounded text-sm">
                  <p
                    className={
                      passwordErrors.minLength ? "text-error" : "text-success"
                    }
                  >
                    {passwordErrors.minLength ? "✗" : "✓"} At least 6 characters
                  </p>
                  <p
                    className={
                      passwordErrors.uppercase ? "text-error" : "text-success"
                    }
                  >
                    {passwordErrors.uppercase ? "✗" : "✓"} One uppercase letter
                  </p>
                  <p
                    className={
                      passwordErrors.lowercase ? "text-error" : "text-success"
                    }
                  >
                    {passwordErrors.lowercase ? "✗" : "✓"} One lowercase letter
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Confirm Password
                </span>
              </label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="input input-bordered"
                required
              />
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Creating account...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="divider my-2">OR</div>

          {/* Google Register Button */}
          <button
            onClick={handleGoogleRegister}
            className="btn btn-outline w-full gap-2"
            disabled={loading}
          >
            <FaGoogle /> Sign up with Google
          </button>

          {/* Login Link */}
          <p className="text-center text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="link link-primary font-semibold">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
