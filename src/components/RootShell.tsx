import type { ReactNode } from "react";
import type { Viewport } from "next";
import "@/app/globals.css";
import { geistMono, inter, manrope, sora } from "@/app/fonts";
import { SiteHeader } from "./SiteHeader";
import { SmoothScroll } from "./SmoothScroll";
import { Analytics } from "./Analytics";
import { Background, MobileBar } from "./SiteChrome";
import type { Lang } from "@/lib/i18n";

export const viewport: Viewport = {
  themeColor: "#04060C",
  colorScheme: "dark",
};

const fontVars = [manrope, inter, geistMono, sora].map((f) => f.variable).join(" ");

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
        <a href="#main" className="skip29">
          {lang === "el" ? "Μετάβαση στο περιεχόμενο" : "Skip to content"}
        </a>
        <Background />
        <SmoothScroll />
        <SiteHeader />
        <main id="main">{children}</main>
        <MobileBar />
        <Analytics />
      </body>
    </html>
  );
}
