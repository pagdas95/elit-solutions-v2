import Link from "next/link";
import type { ReactNode } from "react";
import { GhostButton, PrimaryButton, wrap } from "./ui";
import { lhref, type Lang, type T } from "@/lib/i18n";
import { site } from "@/lib/site";

const TX: T<{
  start: string;
  call: string;
  nav: [string, string][];
  privacy: string;
  terms: string;
  top: string;
  footer: string;
  country: string;
  layers: string;
}> = {
  en: {
    start: "Start a project",
    call: "Book a 20-minute call",
    nav: [["/", "Home"], ["/services", "Services"], ["/lab", "Work"], ["/contact", "Contact"]],
    privacy: "Privacy",
    terms: "Terms",
    top: "Back to top ↑",
    footer: "Footer",
    country: "Cyprus",
    layers: "L1 INTERFACE · L2 SYSTEMS · L3 INTELLIGENCE",
  },
  el: {
    start: "Ξεκινήστε ένα έργο",
    call: "Κλείστε κλήση 20 λεπτών",
    nav: [["/", "Αρχική"], ["/services", "Υπηρεσίες"], ["/lab", "Έργα"], ["/contact", "Επικοινωνία"]],
    privacy: "Απόρρητο",
    terms: "Όροι χρήσης",
    top: "Επιστροφή στην κορυφή ↑",
    footer: "Υποσέλιδο",
    country: "Κύπρος",
    layers: "L1 ΔΙΕΠΑΦΗ · L2 ΣΥΣΤΗΜΑΤΑ · L3 ΕΥΦΥΪΑ",
  },
};

/**
 * Midnight sheet that slides over the last light section,
 * with an optional CTA block above the footer.
 */
export function DarkSheet({
  children,
  id,
  overlap = true,
}: {
  children: ReactNode;
  id?: string;
  overlap?: boolean;
}) {
  return (
    <div
      id={id}
      data-nav="dark"
      className={`sheet relative z-[3] bg-midnight text-ice ${overlap ? "-mt-14" : ""}`}
    >
      {children}
    </div>
  );
}

export function CtaBlock({ lang, line1, line2 }: { lang: Lang; line1: string; line2: string }) {
  const tx = TX[lang];
  return (
    <section
      aria-labelledby="cta-h"
      className={`${wrap} flex flex-wrap items-end justify-between gap-10 pt-[clamp(80px,9vw,128px)] pb-[clamp(64px,7vw,96px)]`}
    >
      <h2
        id="cta-h"
        className="display m-0 text-[clamp(56px,7vw,112px)] leading-[0.88]"
      >
        {line1}
        <br />
        <span className="text-mute2">{line2}</span>
      </h2>
      <div className="flex flex-wrap gap-3">
        <PrimaryButton href={lhref(lang, "/contact")}>{tx.start}</PrimaryButton>
        <GhostButton href={lhref(lang, "/contact#enquiry")}>{tx.call}</GhostButton>
      </div>
    </section>
  );
}

export function Footer({ lang }: { lang: Lang; padTop?: boolean }) {
  const tx = TX[lang];
  const c = site.contact;
  return (
    <footer
      data-nav="dark"
      className="relative z-[3] overflow-hidden border-t border-[rgba(148,163,184,0.16)] bg-midnight px-[clamp(18px,3vw,40px)] pt-[clamp(40px,5vw,70px)] pb-[30px]"
    >
      <div className="flex flex-wrap justify-between gap-8 text-[15px]">
        <nav aria-label={tx.footer} className="flex flex-wrap gap-x-8 gap-y-3">
          {tx.nav.map(([href, label]) => (
            <Link key={href} href={lhref(lang, href)} className="tl text-fg2 no-underline hover:text-ice">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <Link href={lhref(lang, "/privacy")} className="tl text-mute no-underline hover:text-ice">{tx.privacy}</Link>
          <Link href={lhref(lang, "/terms")} className="tl text-mute no-underline hover:text-ice">{tx.terms}</Link>
          <a href="#top" className="tl text-mute no-underline hover:text-ice">{tx.top}</a>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="foot29-mark display mt-[clamp(28px,4vw,48px)] mb-0 leading-[0.8] tracking-[-0.05em] whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgba(148,163,184,0.35)]"
      >
        ElIT Solutions
      </p>
      <div className="mt-[30px] flex flex-wrap justify-between gap-3.5 text-[15px] font-medium text-[#AEB7C7]">
        <span>
          {c.phone}, {c.email}, {c.city || (lang === "el" ? "[Πόλη]" : "[City]")}, {tx.country}
        </span>
        <span>
          © 2026 {site.legal.name || (lang === "el" ? "[Νομική επωνυμία]" : "[Legal name]")}, {lang === "el" ? "[Αρ. εγγραφής ΗΕ]" : "[HE number]"}
        </span>
      </div>
    </footer>
  );
}
