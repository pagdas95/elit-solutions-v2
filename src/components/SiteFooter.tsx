import Link from "next/link";
import type { ReactNode } from "react";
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
  reply: string;
}> = {
  en: {
    start: "Start a project",
    call: "Book a 20-minute call",
    nav: [["/", "Home"], ["/services", "Services"], ["/work", "Work"], ["/contact", "Contact"]],
    privacy: "Privacy",
    terms: "Terms",
    top: "Back to top ↑",
    footer: "Footer",
    country: "Cyprus",
    layers: "L1 INTERFACE · L2 SYSTEMS · L3 INTELLIGENCE",
    reply: "We reply within one working day. No pitch, just a clear next step.",
  },
  el: {
    start: "Ξεκινήστε ένα έργο",
    call: "Κλείστε κλήση 20 λεπτών",
    nav: [["/", "Αρχική"], ["/services", "Υπηρεσίες"], ["/work", "Έργα"], ["/contact", "Επικοινωνία"]],
    privacy: "Απόρρητο",
    terms: "Όροι χρήσης",
    top: "Επιστροφή στην κορυφή ↑",
    footer: "Υποσέλιδο",
    country: "Κύπρος",
    layers: "L1 ΔΙΕΠΑΦΗ · L2 ΣΥΣΤΗΜΑΤΑ · L3 ΕΥΦΥΪΑ",
    reply: "Απαντάμε μέσα σε μία εργάσιμη μέρα. Χωρίς πώληση, μόνο ένα καθαρό επόμενο βήμα.",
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
      className={`relative z-[3] rounded-t-[clamp(28px,4vw,56px)] bg-midnight text-ice ${overlap ? "-mt-14" : ""}`}
    >
      {children}
    </div>
  );
}

/** Closing call to action in the v29 style: big centred headline, one cyan action, WhatsApp beside it. */
export function CtaBlock({ lang, line1, line2 }: { lang: Lang; line1: string; line2: string }) {
  const tx = TX[lang];
  const c = site.contact;
  return (
    <section
      aria-labelledby="cta-h"
      className="flex flex-col items-center gap-8 px-[clamp(18px,3vw,40px)] pt-[clamp(96px,11vw,170px)] pb-[clamp(72px,8vw,120px)] text-center"
    >
      <h2
        id="cta-h"
        className="m-0 max-w-[14ch] font-[family-name:var(--font-display)] text-[clamp(56px,8.4vw,150px)] leading-[0.92] font-semibold tracking-[-0.045em] [text-wrap:balance]"
      >
        {line1} <span className="text-[#AEB7C7]">{line2}</span>
      </h2>
      <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
        <Link
          href={lhref(lang, "/contact")}
          className="mag pl bcy inline-flex min-h-14 items-center gap-2.5 rounded-full bg-accent px-7 text-base font-semibold text-midnight no-underline"
        >
          {tx.call} <span aria-hidden="true">→</span>
        </Link>
        <a href={c.whatsappHref} className="tl inline-flex min-h-11 items-center gap-2 text-base font-medium text-ice no-underline">
          <span className="text-[#34D399]" aria-hidden="true">●</span> {c.phone}
        </a>
      </div>
      <p className="m-0 text-[15px] text-[#AEB7C7]">{tx.reply}</p>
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
            <Link key={href} href={lhref(lang, href)} className="tl inline-flex min-h-8 items-center text-fg2 no-underline hover:text-ice">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <Link href={lhref(lang, "/privacy")} className="tl inline-flex min-h-8 items-center text-mute no-underline hover:text-ice">{tx.privacy}</Link>
          <Link href={lhref(lang, "/terms")} className="tl inline-flex min-h-8 items-center text-mute no-underline hover:text-ice">{tx.terms}</Link>
          <a href="#top" className="tl inline-flex min-h-8 items-center text-mute no-underline hover:text-ice">{tx.top}</a>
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
