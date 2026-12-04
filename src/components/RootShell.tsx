import type { ReactNode } from "react";
import type { Viewport } from "next";
import "@/app/globals.css";
import { barlow, geistMono, inter, sora } from "@/app/fonts";
import { SiteHeader } from "./SiteHeader";
import { SmoothScroll } from "./SmoothScroll";
import { Analytics } from "./Analytics";
import type { Lang } from "@/lib/i18n";

export const viewport: Viewport = {
  themeColor: "#05070D",
  colorScheme: "dark",
};

const fontVars = [barlow, inter, geistMono, sora].map((f) => f.variable).join(" ");

/** <html>/<body> shared by the English and Greek root layouts. */
export function RootShell({
  lang,
  fontClass = "",
  children,
}: {
  lang: Lang;
  /** Extra font variables, e.g. the Greek faces on /el. */
  fontClass?: string;
  children: ReactNode;
}) {
  return (
    <html lang={lang} className={`${fontVars} ${fontClass} antialiased`}>
      <body id="top">
        <a
          href="#main"
          className="sr-only-h focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:h-auto focus:w-auto focus:rounded-lg focus:bg-accent focus:px-4 focus:py-3 focus:text-midnight"
        >
          {lang === "el" ? "Μετάβαση στο περιεχόμενο" : "Skip to content"}
        </a>
        <SmoothScroll />
        <SiteHeader />
        <main id="main">{children}</main>
        <Analytics />
      </body>
    </html>
  );
}
