import { useEffect, useState } from "react";

// Follows the visitor's system until they choose for themselves.
const saved = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};
const system = () => window.matchMedia("(prefers-color-scheme: dark)");

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    return saved() ?? (system().matches ? "dark" : "light");
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const query = system();
    const follow = () => {
      if (!saved()) setTheme(query.matches ? "dark" : "light");
    };
    query.addEventListener("change", follow);
    return () => query.removeEventListener("change", follow);
  }, []);

  const change = () => {
    const next = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", next);
    } catch {
      // private mode: the choice lasts until the page closes
    }
    setTheme(next);
  };
  return [theme === "dark", change];
}
