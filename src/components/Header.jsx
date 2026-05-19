// Header component with Clean Urban / Cyber Blue theme styling

import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  FiLogOut,
  FiLogIn,
  FiMenu,
  FiX,
  FiPackage,
  FiUser,
} from "react-icons/fi";
import { MdDarkMode, MdLightMode } from "react-icons/md";

import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { isImporter, isExporter } from "../utils/roleUtils";
import { showSuccess } from "../utils/helpers";

export default function Header() {
  const { user, logout } = useAuth();
  const { resolvedTheme, toggleTheme } = useTheme();

  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // ======================================================
  // LOGOUT
  // ======================================================

  const handleLogout = async () => {
    try {
      await logout();

      showSuccess("Logged out successfully");

      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // ======================================================
  // NAVIGATION LINKS
  // ======================================================

  const isExp = isExporter(user);
  const isImp = isImporter(user);

  const navLinks = (
    <>
      <Link
        to="/products"
        className="relative px-3 py-2 text-sm font-medium text-base-content/80 hover:text-primary transition-colors duration-300"
      >
        All Products
      </Link>

      {user && (
        <>
          {isExp && (
            <>
              <Link
                to="/my-exports"
                className="relative px-3 py-2 text-sm font-medium text-base-content/80 hover:text-primary transition-colors duration-300"
              >
                My Exports
              </Link>

              <Link
                to="/add-export"
                className="relative px-3 py-2 text-sm font-medium text-base-content/80 hover:text-primary transition-colors duration-300"
              >
                Add Export
              </Link>
            </>
          )}

          {isImp && (
            <Link
              to="/my-imports"
              className="relative px-3 py-2 text-sm font-medium text-base-content/80 hover:text-primary transition-colors duration-300"
            >
              My Imports
            </Link>
          )}

          <Link
            to="/my-profile"
            className="relative px-3 py-2 text-sm font-medium text-base-content/80 hover:text-primary transition-colors duration-300"
          >
            Profile
          </Link>
        </>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50">
      {/* Blur Background */}
      <div className="absolute inset-0 bg-base-100/80 backdrop-blur-xl border-b border-primary/10" />

      <nav className="relative navbar container mx-auto px-4 py-3">
        {/* ======================================================
            LEFT SIDE
        ====================================================== */}

        <div className="flex-1">
          <Link to="/" className="group flex items-center gap-3">
            {/* Logo */}
            <div className="relative">
              <div className="absolute inset-0 bg-primary blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-300 rounded-full" />

              <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-info shadow-lg shadow-primary/20">
                <FiPackage className="text-white text-lg" />
              </div>
            </div>

            {/* Brand */}
            <div>
              <h1 className="text-xl font-black tracking-tight">
                <span className="text-base-content">Import</span>
                <span className="text-primary">Hub</span>
              </h1>

              <p className="text-[11px] uppercase tracking-[0.25em] text-base-content/50">
                Global Trade Platform
              </p>
            </div>
          </Link>
        </div>

        {/* ======================================================
            DESKTOP NAVIGATION
        ====================================================== */}

        <div className="hidden lg:flex items-center gap-1 bg-base-200/50 border border-base-300 rounded-2xl px-3 py-1">
          {navLinks}
        </div>

        {/* ======================================================
            RIGHT SIDE
        ====================================================== */}

        <div className="flex items-center gap-2 ml-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-circle border border-base-300 hover:border-primary hover:bg-primary/10 transition-all duration-300"
            title="Toggle Theme"
          >
            {resolvedTheme === "dark" ? (
              <MdLightMode size={20} className="text-yellow-300" />
            ) : (
              <MdDarkMode size={20} className="text-primary" />
            )}
          </button>

          {/* ======================================================
              USER SECTION
          ====================================================== */}

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                {/* User Card */}
                <div className="flex items-center gap-3 bg-base-200/60 border border-base-300 rounded-2xl px-3 py-2">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-primary blur-md opacity-30" />

                    <img
                      src={user.photoURL || "https://i.ibb.co/2kR5zqM/user.png"}
                      alt={user.displayName || "User"}
                      className="relative w-10 h-10 rounded-full object-cover border-2 border-primary/30"
                    />
                  </div>

                  <div className="leading-tight">
                    <p className="text-xs text-base-content/50">Welcome back</p>

                    <h4 className="text-sm font-semibold">
                      {user.displayName || "Importer"}
                    </h4>
                  </div>
                </div>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="btn btn-error btn-sm rounded-xl text-white"
                >
                  <FiLogOut />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm rounded-xl">
                  <FiLogIn />
                  Login
                </Link>

                <Link
                  to="/register"
                  className="btn btn-primary btn-sm rounded-xl shadow-lg shadow-primary/20"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* ======================================================
              MOBILE MENU BUTTON
          ====================================================== */}

          <button
            className="lg:hidden btn btn-ghost btn-circle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </nav>

      {/* ======================================================
          MOBILE MENU
      ====================================================== */}

      {mobileMenuOpen && (
        <div className="lg:hidden relative border-t border-primary/10 bg-base-100/95 backdrop-blur-xl">
          <div className="container mx-auto px-4 py-5 space-y-3">
            {/* User Info */}
            {user && (
              <div className="flex items-center gap-3 bg-base-200 rounded-2xl p-4 mb-4">
                <img
                  src={user.photoURL || "https://i.ibb.co/2kR5zqM/user.png"}
                  alt="User"
                  className="w-12 h-12 rounded-full object-cover border border-primary/30"
                />

                <div>
                  <p className="text-xs text-base-content/50">Signed in as</p>

                  <h4 className="font-semibold">{user.displayName}</h4>
                  {user?.role && (
                    <div className="mt-1">
                      <span className="inline-flex items-center rounded-full bg-base-200 px-3 py-1 text-xs font-semibold text-base-content">
                        {String(user.role).charAt(0).toUpperCase() +
                          String(user.role).slice(1)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex flex-col gap-2">
              <Link
                to="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-ghost justify-start rounded-xl"
              >
                All Products
              </Link>

              {user && (
                <>
                  {user.role === "exporter" && (
                    <>
                      <Link
                        to="/my-exports"
                        onClick={() => setMobileMenuOpen(false)}
                        className="btn btn-ghost justify-start rounded-xl"
                      >
                        My Exports
                      </Link>

                      <Link
                        to="/add-export"
                        onClick={() => setMobileMenuOpen(false)}
                        className="btn btn-ghost justify-start rounded-xl"
                      >
                        Add Export
                      </Link>
                    </>
                  )}

                  {user.role === "importer" && (
                    <Link
                      to="/my-imports"
                      onClick={() => setMobileMenuOpen(false)}
                      className="btn btn-ghost justify-start rounded-xl"
                    >
                      My Imports
                    </Link>
                  )}

                  <Link
                    to="/my-profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-ghost justify-start rounded-xl"
                  >
                    <FiUser />
                    My Profile
                  </Link>
                </>
              )}
            </div>

            {/* Auth Buttons */}
            <div className="pt-4 border-t border-base-300 flex flex-col gap-3">
              {user ? (
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="btn btn-error rounded-xl"
                >
                  <FiLogOut />
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-outline rounded-xl"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-primary rounded-xl"
                  >
                    Create Account
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
