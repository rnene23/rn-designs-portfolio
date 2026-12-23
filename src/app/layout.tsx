import type { Metadata } from "next";
import { Google_Sans_Flex, Inter } from "next/font/google";

import { ThemeProvider } from "@/features/theme/theme-provider";

import "./globals.css";

// Brand fonts (docs/DESIGN-SYSTEM.md): self-hosted at build time by
// next/font, preloaded, with metric-adjusted fallbacks to limit layout shift.
// Semantic roles (font-sans, font-heading, font-display) map these in
// src/app/globals.css.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

// Headings: Google Sans Flex (owner decision, homepage wireframe, Dec 2026;
// replaces Space Grotesk). Variable font; only the weight axis is loaded.
// next/font has no metric overrides for this family yet, so no
// metric-adjusted fallback can be generated (adjustFontFallback: false);
// headings may shift slightly when the font arrives.
const googleSansFlex = Google_Sans_Flex({
  variable: "--font-google-sans-flex",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: false,
  fallback: ["system-ui", "Arial", "sans-serif"],
});

// Site identity (PRD v0.2 §1). "RN Designs" is the working label; page
// titles are suffixed with the owner's name.
export const metadata: Metadata = {
  title: {
    default: "Randy Nene — UX/UI, Product and Graphic Designer",
    template: "%s | Randy Nene",
  },
  description:
    "Portfolio of Randy Nene, a multidisciplinary UX/UI, product and graphic designer expanding into frontend development.",
  applicationName: "RN Designs",
  authors: [{ name: "Randy Nene" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the theme script sets the .dark class and
    // color-scheme on <html> before hydration (applies to this element only).
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${googleSansFlex.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
