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

// Detect operating system theme
const getSystemTheme = () => {
  if (typeof window === "undefined") {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

// Get saved theme
const getSavedTheme = () => {
  if (typeof window === "undefined") {
    return "system";
  }

  return localStorage.getItem(STORAGE_KEY) || "system";
};

// Apply theme to DOM
const applyTheme = (theme) => {
  const root = document.documentElement;

  // DaisyUI support
  root.setAttribute("data-theme", theme);

  // Tailwind dark mode
  root.classList.remove("light", "dark");
  root.classList.add(theme);

  // Better browser rendering
  root.style.colorScheme = theme;
};

// ======================================================
// PROVIDER
// ======================================================

export function ThemeProvider({ children }) {
  // light | dark | system
  const [themeMode, setThemeMode] = useState(getSavedTheme);

  // Prevent hydration flash
  const [mounted, setMounted] = useState(false);

  // Final resolved theme
  const resolvedTheme = themeMode === "system" ? getSystemTheme() : themeMode;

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
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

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

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  // ======================================================
  // CONTEXT VALUE
  // ======================================================

  const value = useMemo(
    () => ({
      // Current selected mode
      themeMode,

      // Final applied theme
      resolvedTheme,

      // Helpers
      isDark: resolvedTheme === "dark",
      isLight: resolvedTheme === "light",

      // Actions
      setThemeMode,
      toggleTheme,

      // State
      mounted,
    }),
    [themeMode, resolvedTheme, mounted, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// ======================================================
// CUSTOM HOOK
// ======================================================

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
