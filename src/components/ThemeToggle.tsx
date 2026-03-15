"use client";

import { useRef, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { type Theme, applyTheme, getStoredTheme, getSystemTheme } from "@/lib/theme";

function subscribeToTheme(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function getThemeSnapshot(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

export const ThemeToggle = (): React.ReactElement => {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerSnapshot);
  const initialized = useRef(false);

  if (!initialized.current && typeof window !== "undefined") {
    const stored = getStoredTheme();
    const current = stored ?? getSystemTheme();
    if (current !== theme) {
      applyTheme(current);
    }
    initialized.current = true;
  }

  const toggle = (): void => {
    const next: Theme = theme === "light" ? "dark" : "light";
    applyTheme(next);
  };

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
