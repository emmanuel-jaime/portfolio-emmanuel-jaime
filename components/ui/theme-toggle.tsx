"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggleTheme() {
    const next = document.documentElement.classList.contains("light") ? "dark" : "light";
    document.documentElement.classList.toggle("light", next === "light");
    localStorage.setItem("theme", next);
  }

  return (
    <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Cambiar tema claro u oscuro">
      <Sun className="dark-only" size={18} />
      <Moon className="light-only" size={18} />
    </button>
  );
}
