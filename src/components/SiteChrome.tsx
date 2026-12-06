"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { langFromPath, lhref } from "@/lib/i18n";
import { site } from "@/lib/site";

/** Living background shared by every page: three slow aurora glows, a calm blueprint grid and film grain. */
export function Background() {
  return (
    <>
      <div className="aur" aria-hidden="true">
        <span className="ab ab1" />
        <span className="ab ab2" />
        <span className="ab ab3" />
        <span className="agrid" />
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  );
}

/** Phone-only quick contact bar: WhatsApp and the 20-minute call. */
export function MobileBar() {
  const pathname = usePathname();
  const lang = langFromPath(pathname);
  const isHome = pathname === lhref(lang, "/");
  const el = lang === "el";
  return (
    <nav
      aria-label={el ? "Γρήγορη επικοινωνία" : "Quick contact"}
      className="mbar fixed right-3 bottom-3 left-3 z-50 gap-2 rounded-full border border-[rgba(148,163,184,0.16)] bg-[rgba(10,14,24,0.92)] p-1.5 backdrop-blur-[12px]"
    >
      <a
        href={site.contact.whatsappHref}
        className="flex min-h-12 flex-1 items-center justify-center gap-2 text-[15px] font-semibold text-[#F2F5FA] no-underline"
      >
        <span className="inline-flex text-[#34D399]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z" />
          </svg>
        </span>
        WhatsApp
      </a>
      <Link
        href={isHome ? "#contact" : lhref(lang, "/contact")}
        className="pl bcy flex min-h-12 flex-[1.4] items-center justify-center rounded-full bg-accent text-[15px] font-semibold text-midnight no-underline"
      >
        {el ? "Κλήση 20 λεπτών" : "Book a 20-min call"}
      </Link>
    </nav>
  );
}
