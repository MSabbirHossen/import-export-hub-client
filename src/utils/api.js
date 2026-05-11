// API Utility Module
// Handles all HTTP requests to the backend with automatic token attachment
// and global error handling

import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

console.log("🔗 API URL configured:", API_URL);

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor - adds auth token to all requests
api.interceptors.request.use(
  async (config) => {
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        if (user.token) {
          config.headers.Authorization = `Bearer ${user.token}`;
        }
      }
    } catch (error) {
      console.error("Error reading user from localStorage:", error);
    }
    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  },
);

// Response interceptor - handles errors and token expiration
api.interceptors.response.use(
  (response) => {
    // Return response data directly for cleaner syntax
    return response.data;
  },
  (error) => {
    const errorMessage = error.response?.data?.message || error.message;

    // Handle 401 Unauthorized - token expired or invalid
    if (error.response?.status === 401) {
      console.warn("⚠️ Unauthorized access - redirecting to login");
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    // Handle 403 Forbidden - user doesn't have permission
    if (error.response?.status === 403) {
      console.error("❌ Forbidden:", errorMessage);
    }

    // Log error for debugging
    console.error("API Error:", {
      status: error.response?.status,
      message: errorMessage,
      data: error.response?.data,
    });

    return Promise.reject(error);
  },
);

// Product API Endpoints
export const productAPI = {
  // Get latest 6 products (public)
  getLatest: () => api.get("/products/latest"),

  // Get all products with pagination (public)
  getAll: (page = 1, limit = 10) =>
    api.get("/products/all", { params: { page, limit } }),

  // Search products by query (public)
  search: (query) => api.get("/products/search", { params: { q: query } }),

  // Get single product by ID (public)
  getById: (productId) => api.get(`/products/${productId}`),

  // Create new product (protected)
  create: (productData) => api.post("/products/add", productData),

  // Update product (protected)
  update: (productId, productData) =>
    api.put(`/products/${productId}`, productData),

  // Delete product (protected)
  delete: (productId) => api.delete(`/products/${productId}`),

  // Get user's products (protected)
  getMyProducts: () => api.get("/products/exports/my-exports"),
};

// Import API Endpoints
export const importAPI = {
  // Get all imports for user (protected)
  getAll: () => api.get("/imports"),

  // Get single import by ID (protected)
  getById: (importId) => api.get(`/imports/${importId}`),

  // Create new import request (protected)
  create: (importData) => api.post("/imports", importData),

  // Update import status (protected)
  update: (importId, importData) => api.put(`/imports/${importId}`, importData),

  // Cancel import (protected)
  delete: (importId) => api.delete(`/imports/${importId}`),

  // Get imports for a product
  getByProductId: (productId) => api.get("/imports", { params: { productId } }),
};

// User API Endpoints
export const userAPI = {
  // Get user profile (protected)
  getProfile: () => api.get("/users/profile"),

  // Update user profile (protected)
  updateProfile: (userData) => api.put("/users/profile", userData),

  // Register new user (public - but requires Firebase token)
  register: (userData) => api.post("/users/register", userData),
};

// Analytics API Endpoints
export const analyticsAPI = {
  // Get dashboard analytics (protected)
  getDashboard: () => api.get("/analytics/dashboard"),

  // Get sales analytics (protected)
  getSales: (timeRange = "30d") =>
    api.get("/analytics/sales", { params: { range: timeRange } }),

  // Get product analytics (protected)
  getProducts: () => api.get("/analytics/products"),
};

// Notification API Endpoints
export const notificationAPI = {
  // Get all notifications (protected)
  getAll: () => api.get("/notifications"),

  // Mark notification as read (protected)
  markAsRead: (notificationId) =>
    api.put(`/notifications/${notificationId}/read`),

  // Delete notification (protected)
  delete: (notificationId) => api.delete(`/notifications/${notificationId}`),
};

// Health check
export const healthCheck = () => api.get("/health");

export default api;
