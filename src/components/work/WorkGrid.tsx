"use client";

import Link from "next/link";
import { Fragment, useRef } from "react";
import { lhref, type Lang } from "@/lib/i18n";
import { PROJECTS, projectPath } from "../project/data";
import { useFeaturedWork } from "../v29/useFeaturedWork";
import "../v29/fw.css";

const TX = {
  en: {
    h: "Client work",
    lead: "Two Cypriot businesses running on websites we built and still look after. Open one to see the whole project.",
    live: "Live",
    open: "open the project",
    nextT: ["Your business,", "next."],
    nextTags: "Website • System • Automation",
    nextH: "Start a project like these",
  },
  el: {
    h: "Έργα πελατών",
    lead: "Δύο κυπριακές επιχειρήσεις που λειτουργούν με ιστοσελίδες που φτιάξαμε και ακόμα φροντίζουμε. Ανοίξτε ένα για να δείτε όλο το έργο.",
    live: "Σε λειτουργία",
    open: "άνοιγμα του έργου",
    nextT: ["Η επιχείρησή σας,", "μετά."],
    nextTags: "Ιστοσελίδα • Σύστημα • Αυτοματισμός",
    nextH: "Ξεκινήστε ένα παρόμοιο έργο",
  },
};

/** The client tiles, in the same Lusion-style grid as the homepage. */
export function WorkGrid({ lang }: { lang: Lang }) {
  const tx = TX[lang];
  const root = useRef<HTMLDivElement>(null);
  useFeaturedWork(root);
  return (
    <div ref={root}>
      <section className="fw relative z-[3] text-[#0B0E15]" aria-labelledby="client-h">
        <div className="fwhead grid grid-cols-[minmax(0,1fr)_minmax(240px,330px)] items-end gap-8">
          <h2
            id="client-h"
            className="fwt m-0 font-[family-name:var(--font-display)] text-[clamp(56px,8.4vw,150px)] leading-[0.92] font-semibold tracking-[-0.04em]"
          >
            {tx.h.split(" ").map((w, i) => (
              <Fragment key={w}>
                {i > 0 && " "}
                <span className="fwl">
                  <span>{w}</span>
                </span>
              </Fragment>
            ))}
          </h2>
          <p className="m-0 max-w-[330px] text-[15px] leading-[1.55] text-[#4A5162]">{tx.lead}</p>
        </div>
        <div className="fwgrid mt-[clamp(40px,5vw,76px)] grid grid-cols-2 gap-x-[clamp(20px,2.2vw,32px)] gap-y-[clamp(44px,5vw,80px)]">
          {PROJECTS.map((p) => {
            const t = p.text[lang];
            const v = t.frames[0];
            return (
              <article key={p.slug} className="fwi relative">
                <div className="fwk">
                  <div className="fwm relative aspect-[16/10.4] overflow-hidden rounded-2xl bg-[#0A0E17]">
                    <div className="fwp absolute inset-x-0 -inset-y-[6%]">
                      {v.kind === "video" && (
                        <video className="fwimg fwv" src={v.src} poster={v.poster} muted loop playsInline preload="metadata" aria-label={v.alt} />
                      )}
                    </div>
                    <span className="fwpill absolute top-4 left-4 z-[1] inline-flex items-center gap-[7px] rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-medium text-[#0B0E15]">
                      <span className="size-1.5 rounded-full bg-[#12B76A]" />
                      {tx.live}
                    </span>
                  </div>
                </div>
                <p className="fwtags mt-[18px] mb-0 text-[15px] text-[#4A5162]">{t.services.join(" • ")}</p>
                <h3 className="fwh mt-1 mb-0 font-[family-name:var(--font-display)] text-[clamp(30px,2.9vw,48px)] leading-[1.05] font-medium tracking-[-0.035em]">
                  <Link className="fwbtn" href={lhref(lang, projectPath(p.slug))} aria-label={`${t.title}: ${tx.open}`}>
                    <span className="fwarr" aria-hidden="true">
                      →
                    </span>
                    <span>{t.title}</span>
                  </Link>
                </h3>
              </article>
            );
          })}
          <article className="fwi relative">
            <div className="fwk">
              <div className="fwm relative flex aspect-[16/10.4] items-end overflow-hidden rounded-2xl fwnext p-[clamp(20px,3vw,40px)] text-[#F2F5FA]">
                <p className="ynext m-0 font-[family-name:var(--font-display)] text-[clamp(26px,4.6vw,80px)] leading-[0.92] font-semibold tracking-[-0.045em]">
                  {tx.nextT[0]}
                  <br />
                  {tx.nextT[1]}
                </p>
              </div>
            </div>
            <p className="fwtags mt-[18px] mb-0 text-[15px] text-[#4A5162]">{tx.nextTags}</p>
            <h3 className="fwh mt-1 mb-0 font-[family-name:var(--font-display)] text-[clamp(30px,2.9vw,48px)] leading-[1.05] font-medium tracking-[-0.035em]">
              <Link className="fwbtn" href={lhref(lang, "/contact")}>
                <span className="fwarr" aria-hidden="true">
                  →
                </span>
                <span>{tx.nextH}</span>
              </Link>
            </h3>
          </article>
        </div>
      </section>
    </div>
  );
}
