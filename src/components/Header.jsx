// Header component with navigation and user authentication UI
import React from "react";
import { Link, useNavigate } from "react-router";
import { FiLogOut, FiLogIn, FiMenu, FiX } from "react-icons/fi";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { showSuccess } from "../utils/helpers";
import { useState } from "react";

export default function Header() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle user logout
  const handleLogout = async () => {
    try {
      await logout();
      showSuccess("Logged out successfully");
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 shadow-lg">
      <nav className="navbar bg-base-100">
        <div className="flex-1">
          {/* Logo/Brand */}
          <Link to="/" className="btn btn-ghost text-xl font-bold">
            🚢 ImportHub
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-2 items-center">
          <Link to="/products" className="btn btn-ghost btn-sm">
            All Products
          </Link>
          {user && (
            <>
              <Link to="/my-exports" className="btn btn-ghost btn-sm">
                My Exports
              </Link>
              <Link to="/my-imports" className="btn btn-ghost btn-sm">
                My Imports
              </Link>
              <Link to="/add-export" className="btn btn-ghost btn-sm">
                Add Export
              </Link>
            </>
          )}
        </div>

        {/* Right side: Theme toggle + Auth buttons */}
        <div className="flex gap-2 items-center">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-circle btn-sm"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <MdLightMode size={20} />
            ) : (
              <MdDarkMode size={20} />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden btn btn-ghost btn-circle btn-sm"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>

          {/* User Section */}
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                <div className="flex items-center gap-2">
                  <img
                    src={
                      user.photoURL ||
                      "https://via.placeholder.com/40x40?text=User"
                    }
                    alt={user.displayName || "User"}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium">
                    {user.displayName}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="btn btn-sm btn-outline btn-error"
                >
                  <FiLogOut /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-sm btn-outline">
                  <FiLogIn /> Login
                </Link>
                <Link to="/register" className="btn btn-sm btn-primary">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-base-100 border-t">
          <div className="flex flex-col gap-2 p-4">
            <Link
              to="/products"
              className="btn btn-ghost btn-block"
              onClick={() => setMobileMenuOpen(false)}
            >
              All Products
            </Link>
            {user && (
              <>
                <Link
                  to="/my-exports"
                  className="btn btn-ghost btn-block"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  My Exports
                </Link>
                <Link
                  to="/my-imports"
                  className="btn btn-ghost btn-block"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  My Imports
                </Link>
                <Link
                  to="/add-export"
                  className="btn btn-ghost btn-block"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Add Export
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="btn btn-error btn-block"
                >
                  <FiLogOut /> Logout
                </button>
              </>
            )}
            {!user && (
              <>
                <Link
                  to="/login"
                  className="btn btn-outline btn-block"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn btn-primary btn-block"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
