// src/context/ThemeContext.jsx

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const ThemeContext = createContext(null);

const THEME_KEY = "app_theme";

export function ThemeProvider({ children }) {
  // user preference: light | dark | system
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "system";
    return localStorage.getItem(THEME_KEY) || "system";
  });

  // detect system theme safely
  const getSystemTheme = () => {
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  // final resolved theme used in UI
  const resolvedTheme = theme === "system" ? getSystemTheme() : theme;

  // apply theme to document
  useEffect(() => {
    const root = document.documentElement;

    // Clean Urban / Cyber Blue ready
    root.setAttribute("data-theme", resolvedTheme);

    // optional Tailwind support
    root.classList.remove("light", "dark");
    root.classList.add(resolvedTheme);

    localStorage.setItem(THEME_KEY, theme);
  }, [theme, resolvedTheme]);

  // listen to system theme changes
  useEffect(() => {
    if (theme !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handler = () => {
      const root = document.documentElement;
      const newTheme = media.matches ? "dark" : "light";

      root.setAttribute("data-theme", newTheme);
      root.classList.remove("light", "dark");
      root.classList.add(newTheme);
    };

    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, [theme]);

  // toggle logic (light <-> dark)
  const toggleTheme = () => {
    setTheme((prev) => {
      if (prev === "system") return "dark";
      return prev === "dark" ? "light" : "dark";
    });
  };

  // clean API for UI
  const value = useMemo(
    () => ({
      theme, // user preference
      resolvedTheme, // actual applied theme
      setTheme,
      toggleTheme,
      isDark: resolvedTheme === "dark",
      isLight: resolvedTheme === "light",
    }),
    [theme, resolvedTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// hook
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}