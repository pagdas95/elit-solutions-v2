import type { ReactNode } from "react";
import { DarkSheet, Footer } from "./SiteFooter";
import { Eyebrow, MaskedTitle, wrap } from "./ui";
import { site } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

export type LegalSection = { id: string; h: string; body: ReactNode };

/** A value the owner still has to supply: visible on previews so it can't be missed. */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-[rgba(56,232,255,0.16)] px-1.5 py-0.5 font-medium text-ice">[{children}]</mark>
  );
}

export function LegalName({ lang }: { lang: Lang }) {
  return site.legal.name ? <>{site.legal.name}</> : <Todo>{lang === "el" ? "Νομική επωνυμία" : "Legal business name"}</Todo>;
}
export function LegalAddress({ lang }: { lang: Lang }) {
  return site.legal.address ? <>{site.legal.address}</> : <Todo>{lang === "el" ? "Διεύθυνση επιχείρησης" : "Business address"}</Todo>;
}

export function LegalPage({
  lang,
  eyebrow,
  line1,
  line2,
  intro,
  updated,
  sections,
}: {
  lang: Lang;
  eyebrow: string;
  line1: string;
  line2: string;
  intro: ReactNode;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <div data-nav="dark" className="relative z-0">
        <section className={`${wrap} flex flex-col gap-7 pt-[168px] pb-[clamp(56px,6vw,88px)]`}>
          <div className="el-rise">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <MaskedTitle
            className="text-[clamp(50px,7.3vw,138px)] leading-[0.95] font-bold tracking-[-0.045em]"
            lines={[{ text: line1 }, { text: line2, muted: true }]}
          />
          <div className="el-rise m-0 max-w-[620px] text-lg leading-[29px] text-[#C7CFDB] [animation-delay:280ms]">
            {intro}
          </div>
        </section>
      </div>

      <div data-nav="dark" className="relative z-[1]">
        <div className={`${wrap} flex flex-wrap gap-x-16 gap-y-10 border-t border-[rgba(148,163,184,0.16)] pt-[clamp(48px,6vw,80px)] pb-[clamp(96px,10vw,136px)]`}>
          <nav aria-label={lang === "el" ? "Σε αυτή τη σελίδα" : "On this page"} className="min-w-0 flex-[1_1_240px]">
            <div className="flex flex-col gap-4 md:sticky md:top-28">
              <p className="m-0 text-[13px] font-medium text-accent">{lang === "el" ? "Τελευταία ενημέρωση" : "Last updated"} · {updated}
              </p>
              <ol className="m-0 flex list-none flex-col border-t border-[rgba(148,163,184,0.16)] p-0">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="flex gap-3 border-b border-[rgba(148,163,184,0.12)] py-2.5 text-[15px] text-[#AEB7C7] transition-colors hover:text-ice"
                    >
                      <span className="w-6 text-[13px] leading-[22px] text-[#8A93A6]">{String(i + 1).padStart(2, "0")}</span>
                      {s.h}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <article className="glass29 min-w-0 flex-[999_1_600px] rounded-[32px] px-[clamp(22px,4vw,56px)] py-[clamp(28px,4vw,48px)]">
            {sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-h`}
                className={`scroll-mt-28 ${i > 0 ? "mt-10 border-t border-[rgba(148,163,184,0.12)] pt-10" : ""}`}
              >
                <h2 id={`${s.id}-h`} className="m-0 mb-4 text-[clamp(22px,2.2vw,28px)] leading-[1.15] font-semibold tracking-[-0.015em] text-ice">
                  {s.h}
                </h2>
                <div className="legal-prose text-base leading-[27px] text-[#C7CFDB]">{s.body}</div>
              </section>
            ))}
          </article>
        </div>
      </div>

      <DarkSheet overlap={false}>
        <Footer lang={lang} />
      </DarkSheet>
    </>
  );
}
