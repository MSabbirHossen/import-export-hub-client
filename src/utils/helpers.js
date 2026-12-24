import { toast } from "react-toastify";

export const showSuccess = (message) => toast.success(message);
export const showError = (message) => toast.error(message);

export const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

export const formatMoney = (amount, currency = "USD") => {
  const value = Number(amount) || 0;
  try {
    return new Intl.NumberFormat("en", { style: "currency", currency }).format(value);
  } catch {
    return `${value.toFixed(2)} ${currency}`; // not a currency code Intl knows
  }
};

export const formatNumber = (value) =>
  new Intl.NumberFormat("en").format(Number(value) || 0);

export const formatDate = (date) =>
  date
    ? new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(date))
    : "";

// Some listings were typed as "ELECTRONICS". Short codes such as "UK" stay.
export const tidyCase = (text = "") =>
  text.length > 3 && text === text.toUpperCase()
    ? text.charAt(0) + text.slice(1).toLowerCase()
    : text;

// "300 in stock" for single units, "300 kg in stock" otherwise.
export const formatQuantity = (quantity, unit) =>
  !unit || ["unit", "units", "pcs", "pc", "piece"].includes(unit.toLowerCase())
    ? formatNumber(quantity)
    : `${formatNumber(quantity)} ${unit}`;

const PAINTS = ["green", "oxide", "blue", "yellow", "slate", "plum"];

// The same category always gets the same paint.
export const paintFor = (text = "") => {
  let hash = 0;
  for (const char of text.toLowerCase()) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return `paint-${PAINTS[hash % PAINTS.length]}`;
};

// Unsplash links serve the full-size original unless told otherwise.
export const sizedImage = (src, width) => {
  try {
    const url = new URL(src);
    if (url.hostname === "images.unsplash.com") {
      url.searchParams.set("w", String(width));
      url.searchParams.set("q", "70");
      url.searchParams.set("auto", "format");
      url.searchParams.set("fit", "crop");
    }
    return url.toString();
  } catch {
    return "";
  }
};

export const MIN_PASSWORD = 8;

export const passwordProblem = (password) => {
  if (password.length < MIN_PASSWORD) return `Use at least ${MIN_PASSWORD} characters`;
  if (!/[A-Z]/.test(password)) return "Add an uppercase letter";
  if (!/[a-z]/.test(password)) return "Add a lowercase letter";
  return "";
};

export const isEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
