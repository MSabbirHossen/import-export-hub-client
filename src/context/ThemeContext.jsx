import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);
const STORAGE_KEY = "importhub-theme";
const systemQuery = window.matchMedia("(prefers-color-scheme: dark)");

const readSaved = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
};

export function ThemeProvider({ children }) {
  const [saved, setSaved] = useState(readSaved);
  const [systemDark, setSystemDark] = useState(systemQuery.matches);
  const theme = saved ?? (systemDark ? "dark" : "light");

  useEffect(() => {
    const onChange = (event) => setSystemDark(event.matches);
    systemQuery.addEventListener("change", onChange);
    return () => systemQuery.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    setSaved(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage is blocked; the choice lasts until the page is closed.
    }
  }, [theme]);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
