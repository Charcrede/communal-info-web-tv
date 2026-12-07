"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const label = theme === "light" ? "Activer le thème sombre" : "Activer le thème clair";

  return (
    <button type="button" className="theme-control" onClick={toggleTheme} aria-label={label} title={label}>
      {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}
