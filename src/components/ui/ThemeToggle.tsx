"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const STORAGE_KEY = "theme";

export function ThemeToggle({ className }: { className?: string }) {
  // Starts null so SSR and the first client render agree (no hydration
  // mismatch). The blocking script in layout.tsx already set the real
  // data-theme attribute on <html> before this ever mounts — we just read
  // it back here to decide which icon to show.
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    // Intentional: this reads client-only state (the data-theme attribute
    // the blocking script set before paint) once on mount. Starting at
    // null on both server and first client render — then updating only
    // here — is what avoids a hydration mismatch; computing this value
    // during render instead (the "fix" this rule usually wants) would
    // make server and client render different content on first paint.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
  }, []);

  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      className={className ?? "p-2 text-paper hover:text-gold transition-colors"}
    >
      {/* Render a neutral placeholder until mounted to avoid an icon flash */}
      {theme === null ? (
        <span className="block size-5" />
      ) : theme === "light" ? (
        <Moon className="size-5" />
      ) : (
        <Sun className="size-5" />
      )}
    </button>
  );
}
