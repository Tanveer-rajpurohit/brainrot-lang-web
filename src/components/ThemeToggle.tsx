"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { type Theme, applyTheme, getStoredTheme, getSystemTheme } from "@/lib/theme";

export const ThemeToggle = (): React.ReactElement => {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = getStoredTheme();
    const current = stored ?? getSystemTheme();
    setTheme(current);
    setMounted(true);
  }, []);

  const toggle = (): void => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    applyTheme(next);
  };

  if (!mounted) {
    return (
      <button
        aria-label="Toggle theme"
        className="w-8 h-8 flex items-center justify-center border border-[var(--border)] rounded-md"
        disabled
      />
    );
  }

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="w-8 h-8 flex items-center justify-center border border-[var(--border)] rounded-md hover:bg-[var(--foreground)]/5 cursor-pointer"
    >
      {theme === "light" ? (
        <Moon size={15} strokeWidth={1.75} />
      ) : (
        <Sun size={15} strokeWidth={1.75} />
      )}
    </button>
  );
};
