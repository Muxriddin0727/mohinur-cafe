"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded-xl px-3 py-1 border border-gray-300 dark:border-gray-700
                 bg-white/70 dark:bg-gray-800/70
                 text-gray-900 dark:text-gray-100
                 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
      title="Toggle theme"
      aria-label="Toggle theme"
    >
      {isDark ? "☀️ Yorug'" : "🌙 Qorong'u"}
    </button>
  );
}