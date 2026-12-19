"use client";

import { navigationSections } from "@/config/navigation";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export function Navbar() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    let savedTheme: string | null = null;

    try {
      savedTheme = window.localStorage?.getItem("portfolio-theme") ?? null;
    } catch {}

    const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : preferredTheme;

    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;

    try {
      window.localStorage?.setItem("portfolio-theme", nextTheme);
    } catch {}
  }

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header className="navbar">
      <a className="nav-monogram" href="#about" aria-label="Shohag Faraji, about">
        SF
      </a>
      <nav aria-label="Portfolio sections">
        {navigationSections.map(({ id, label }) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>

      <button
        className="theme-toggle"
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${nextTheme} mode`}
        title={`Switch to ${nextTheme} mode`}
      >
        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
      </button>
    </header>
  );
}
