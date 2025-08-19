"use client";

import { ThemeProvider } from "next-themes";

export default function Providers({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"   // 👈 dark by default
      enableSystem={false}  // 👈 ignore OS; always start dark
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}