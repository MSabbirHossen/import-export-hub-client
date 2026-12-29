import axios from "axios";
import { auth } from "../config/firebase";

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 20000,
});

http.interceptors.request.use(async (config) => {
  const token = await auth.currentUser?.getIdToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Callers get the response body, or an Error whose message can be shown as is.
http.interceptors.response.use(
  (response) => response.data,
  (cause) => {
    const body = cause.response?.data;
    const message = cause.response
      ? body?.errors?.join(". ") ||
        body?.message ||
        "Something went wrong. Try again."
      : "Can't reach the server. Check your connection and try again.";
    const error = new Error(message, { cause });
    error.status = cause.response?.status;
    return Promise.reject(error);
  },
);

export const productAPI = {
  latest: (limit = 6) => http.get("/products/latest", { params: { limit } }),
  list: (params) => http.get("/products/all", { params }),
  filters: () => http.get("/products/filters"),
  get: (id) => http.get(`/products/${id}`),
  create: (data) => http.post("/products/add", data),
  update: (id, data) => http.put(`/products/${id}`, data),
  remove: (id) => http.delete(`/products/${id}`),
  mine: () => http.get("/products/exports/my-exports"),
  mineCsv: () =>
    http.get("/products/exports/my-exports/csv", { responseType: "blob" }),
};

export const importAPI = {
  mine: (params) => http.get("/imports/my-imports", { params }),
  received: (params) => http.get("/imports/received", { params }),
  create: (productId, quantity) =>
    http.post("/imports/add", { productId, quantity }),
  setQuantity: (id, quantity) => http.put(`/imports/${id}`, { quantity }),
  setStatus: (id, status) => http.patch(`/imports/${id}/status`, { status }),
  remove: (id) => http.delete(`/imports/${id}`),
  mineCsv: () => http.get("/analytics/export/imports", { responseType: "blob" }),
};

export const userAPI = {
  profile: () => http.get("/users/profile"),
  save: (data) => http.post("/users/save-profile", data),
};

export const notificationAPI = {
  list: (params) => http.get("/notifications", { params }),
  unreadCount: () => http.get("/notifications/unread-count"),
  markRead: (id) => http.put(`/notifications/${id}/read`),
  markAllRead: () => http.put("/notifications/read-all"),
  remove: (id) => http.delete(`/notifications/${id}`),
};
