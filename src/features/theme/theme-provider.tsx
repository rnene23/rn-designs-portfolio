"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/** localStorage key holding the visitor's explicit choice ("light" | "dark"). */
export const THEME_STORAGE_KEY = "rn-theme";

/**
 * App-wide theme provider (RN-017). Wraps next-themes with the project
 * configuration so every consumer shares one source of truth:
 * - follows the OS preference until the visitor picks light or dark;
 * - toggles the `.dark` class on <html>, which drives the semantic tokens in
 *   src/app/globals.css;
 * - persists an explicit choice in localStorage (no cookie, so pages stay
 *   statically prerendered) and syncs it across tabs;
 * - injects a blocking inline script that applies the theme before first
 *   paint, avoiding a flash of the wrong theme.
 *
 * <html> must carry `suppressHydrationWarning`, because the script changes
 * its class before React hydrates.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      themes={["light", "dark"]}
      storageKey={THEME_STORAGE_KEY}
      // React warns in development when a component renders a <script>.
      // Rendering it as text/plain on the client (and executable on the
      // server) silences that without changing behaviour: the script only
      // needs to run once, from the server HTML. See Next.js docs,
      // "Preventing flash before hydration".
      scriptProps={{
        type: typeof window === "undefined" ? "text/javascript" : "text/plain",
      }}
    >
      {children}
    </NextThemesProvider>
  );
}
