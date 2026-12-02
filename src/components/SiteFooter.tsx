import Link from "next/link";
import type { ReactNode } from "react";
import { GhostButton, PrimaryButton, wrap } from "./ui";
import { lhref, type Lang, type T } from "@/lib/i18n";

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
    call: "Book a 30-minute call",
    nav: [["/", "Home"], ["/services", "Services"], ["/lab", "Lab"], ["/contact", "Contact"]],
    privacy: "Privacy",
    terms: "Terms",
    top: "Back to top ↑",
    footer: "Footer",
    country: "CYPRUS",
    layers: "L1 INTERFACE · L2 SYSTEMS · L3 INTELLIGENCE",
  },
  el: {
    start: "Ξεκινήστε ένα έργο",
    call: "Κλείστε μια κλήση 30 λεπτών",
    nav: [["/", "Αρχική"], ["/services", "Υπηρεσίες"], ["/lab", "Lab"], ["/contact", "Επικοινωνία"]],
    privacy: "Απόρρητο",
    terms: "Όροι χρήσης",
    top: "Επιστροφή στην κορυφή ↑",
    footer: "Υποσέλιδο",
    country: "ΚΥΠΡΟΣ",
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

export function Footer({ lang, padTop = false }: { lang: Lang; padTop?: boolean }) {
  const tx = TX[lang];
  return (
    <footer className={`${wrap} flex flex-col gap-10 pb-10 ${padTop ? "pt-[72px]" : ""}`}>
      <div className="flex flex-wrap justify-between gap-8 border-t border-line pt-10 text-[15px]">
        <nav aria-label={tx.footer} className="flex flex-wrap gap-x-8 gap-y-3">
          {tx.nav.map(([href, label]) => (
            <Link key={href} href={lhref(lang, href)} className="text-fg2 hover:text-ice">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <Link href={lhref(lang, "/privacy")} className="text-mute hover:text-ice">{tx.privacy}</Link>
          <Link href={lhref(lang, "/terms")} className="text-mute hover:text-ice">{tx.terms}</Link>
          <a href="#top" className="text-mute hover:text-ice">{tx.top}</a>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="display m-0 text-[clamp(64px,10.5vw,150px)] leading-[0.82] text-ice"
      >
        ELIT Solutions
      </p>
      <div className="mono flex flex-wrap justify-between gap-3 text-[11.5px] tracking-[0.08em] text-mute">
        <span>© 2026 ELIT SOLUTIONS · {tx.country}</span>
        <span>{tx.layers}</span>
      </div>
    </footer>
  );
}
