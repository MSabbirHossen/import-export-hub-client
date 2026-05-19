// src/context/ThemeContext.jsx

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const ThemeContext = createContext(null);

const STORAGE_KEY = "importhub-theme";

// ======================================================
// HELPERS
// ======================================================

// Detect system theme
const getSystemTheme = () => {
  if (typeof window === "undefined") return "light";

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

// Get saved theme preference
const getSavedTheme = () => {
  if (typeof window === "undefined") return "system";

  return localStorage.getItem(STORAGE_KEY) || "system";
};

// Apply theme to DOM
const applyTheme = (theme) => {
  if (typeof document === "undefined") return;

  const root = document.documentElement;

  // DaisyUI theme
  root.setAttribute("data-theme", theme);

  // Tailwind dark/light classes
  root.classList.remove("light", "dark");
  root.classList.add(theme);

  // Better browser native UI rendering
  root.style.colorScheme = theme;

  document.body.classList.add("bg-base-100", "text-base-content");
};

// ======================================================
// PROVIDER
// ======================================================

export function ThemeProvider({ children }) {
  // User preference:
  // light | dark | system
  const [themeMode, setThemeMode] = useState(getSavedTheme);

  // Prevent hydration mismatch
  const [mounted, setMounted] = useState(false);

  // Final resolved theme
  const resolvedTheme =
    themeMode === "system" ? getSystemTheme() : themeMode;

  // ======================================================
  // APPLY THEME
  // ======================================================

  useEffect(() => {
    applyTheme(resolvedTheme);

    localStorage.setItem(STORAGE_KEY, themeMode);

    setMounted(true);
  }, [themeMode, resolvedTheme]);

  // ======================================================
  // SYSTEM THEME LISTENER
  // ======================================================

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)",
    );

    const handleChange = () => {
      if (themeMode === "system") {
        applyTheme(getSystemTheme());
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [themeMode]);

  // ======================================================
  // ACTIONS
  // ======================================================

  // Toggle between light and dark
  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => {
      if (prev === "system") {
        return "dark";
      }

      return prev === "dark" ? "light" : "dark";
    });
  }, []);

  // ======================================================
  // CONTEXT VALUE
  // ======================================================

  const value = useMemo(
    () => ({
      // User selected preference
      themeMode,

      // Final active theme
      resolvedTheme,

      // Helpers
      isDark: resolvedTheme === "dark",
      isLight: resolvedTheme === "light",

      // Actions
      setThemeMode,
      toggleTheme,

      // Hydration state
      mounted,
    }),
    [themeMode, resolvedTheme, mounted, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// ======================================================
// CUSTOM HOOK
// ======================================================

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used inside ThemeProvider",
    );
  }

  return context;
}
