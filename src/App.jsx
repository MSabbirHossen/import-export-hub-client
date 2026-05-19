// App.jsx - Main application component with routing
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Context Providers
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";

// Layout Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AllProductsPage from "./pages/AllProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import AddExportPage from "./pages/AddExportPage";
import MyExportsPage from "./pages/MyExportsPage";
import MyImportsPage from "./pages/MyImportsPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import MyProfilePage from "./pages/MyProfilePage";
import UpdateProfilePage from "./pages/UpdateProfilePage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>
          <div className="flex flex-col min-h-screen">
            <Header />

            {/* Main Content */}
            <main className="grow">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route
                  path="/forgot-password"
                  element={<ForgotPasswordPage />}
                />
                <Route path="/products" element={<AllProductsPage />} />
                <Route
                  path="/product/:id"
                  element={
                    <ProtectedRoute>
                      <ProductDetailsPage />
                    </ProtectedRoute>
                  }
                />

                {/* Protected Routes */}
                <Route
                  path="/add-export"
                  element={
                    <ProtectedRoute allowedRoles={["exporter"]}>
                      <AddExportPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/my-exports"
                  element={
                    <ProtectedRoute allowedRoles={["exporter"]}>
                      <MyExportsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/my-imports"
                  element={
                    <ProtectedRoute allowedRoles={["importer"]}>
                      <MyImportsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/my-profile"
                  element={
                    <ProtectedRoute>
                      <MyProfilePage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/update-profile"
                  element={
                    <ProtectedRoute>
                      <UpdateProfilePage />
                    </ProtectedRoute>
                  }
                />

                {/* Catch all - 404 */}
                <Route
                  path="*"
                  element={
                    <div className="container mx-auto px-4 py-12 text-center">
                      <h1 className="text-4xl font-bold mb-4">
                        404 - Page Not Found
                      </h1>
                      <p className="mb-6 text-base-content/70">
                        The page you're looking for doesn't exist.
                      </p>
                      <a href="/" className="btn btn-primary">
                        Go Home
                      </a>
                    </div>
                  }
                />
              </Routes>
            </main>

            <Footer />
          </div>

          {/* Toast Notifications Container */}
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={true}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
