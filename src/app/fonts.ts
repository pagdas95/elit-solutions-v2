import localFont from "next/font/local";

/*
 * Self-hosted fonts (SIL Open Font License), latin subset only.
 * next/font/local preloads them and generates metric-matched fallbacks,
 * so text doesn't jump when the web font arrives.
 */
export const barlow = localFont({
  src: "./fonts/barlow-condensed-latin-700-normal.woff2",
  weight: "700",
  variable: "--font-barlow",
  adjustFontFallback: "Arial",
});

/* Manrope: display and headings (v29 design). Latin here; Greek below. */
export const manrope = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  adjustFontFallback: "Arial",
});

export const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
});

export const geistMono = localFont({
  src: [
    { path: "./fonts/geist-mono-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/geist-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-geist-mono",
  preload: false,
});

export const sora = localFont({
  src: "./fonts/sora-latin-700-normal.woff2",
  weight: "700",
  variable: "--font-sora",
  preload: false,
});

/*
 * Greek: Barlow Condensed and Geist Mono have no Greek letters, so Greek text
 * uses the closest matches. Each face is limited to Greek code points
 * (unicode-range) and listed first in the stacks in globals.css, so Latin text
 * is unaffected. They are attached only in the Greek layout (src/app/el/layout.tsx),
 * so English pages never load them and Greek pages preload the heading and text faces.
 */
export const firaXCGreek = localFont({
  src: "./fonts/fira-sans-extra-condensed-greek-700-normal.woff2",
  weight: "700",
  variable: "--font-greek-display",
  declarations: [{ prop: "unicode-range", value: "U+0370-03FF, U+1F00-1FFF" }],
  adjustFontFallback: false,
  preload: true,
});

export const firaMonoGreek = localFont({
  src: [
    { path: "./fonts/fira-mono-greek-400-normal.woff2", weight: "400" },
    { path: "./fonts/fira-mono-greek-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-greek-mono",
  declarations: [{ prop: "unicode-range", value: "U+0370-03FF, U+1F00-1FFF" }],
  adjustFontFallback: false,
  preload: false,
});

export const manropeGreek = localFont({
  src: "./fonts/manrope-greek-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-greek-manrope",
  declarations: [{ prop: "unicode-range", value: "U+0370-03FF, U+1F00-1FFF" }],
  adjustFontFallback: false,
  preload: true,
});

export const interGreek = localFont({
  src: "./fonts/inter-greek-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-greek-sans",
  declarations: [{ prop: "unicode-range", value: "U+0370-03FF, U+1F00-1FFF" }],
  adjustFontFallback: false,
  preload: true,
});
