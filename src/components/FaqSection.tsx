"use client";

import { useId, useState } from "react";
import { Collapse } from "./Collapse";
import { Eyebrow } from "./ui";
import type { Faq } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

export function FaqSection({
  lang,
  line1,
  line2,
  items,
}: {
  lang: Lang;
  line1: string;
  line2: string;
  items: Faq[];
}) {
  const [open, setOpen] = useState(0);
  const uid = useId();
  return (
    <section
      aria-labelledby="faq-h"
      className={`box-border px-[clamp(18px,3vw,40px)] flex flex-wrap gap-x-16 gap-y-10 pb-[clamp(64px,7vw,96px)]`}
    >
      <div className="flex min-w-0 flex-[1_1_clamp(320px,30vw,560px)] flex-col gap-5">
        <Eyebrow>{lang === "el" ? "Συχνές ερωτήσεις" : "Questions"}</Eyebrow>
        <h2
          id="faq-h"
          className="m-0 font-[family-name:var(--font-display)] text-[clamp(44px,4.6vw,84px)] leading-[0.95] font-semibold tracking-[-0.042em] text-ice [overflow-wrap:anywhere]"
        >
          {line1}
          <br />
          <span className="text-[#AEB7C7]">{line2}</span>
        </h2>
      </div>
      <div className="min-w-0 flex-[999_1_560px] glass29 rounded-[28px] px-[clamp(20px,3vw,36px)] py-2">
        {items.map(([q, a], i) => {
          const on = open === i;
          const pid = `${uid}-faq-${i}`;
          return (
            <div
              key={q}
              className={i === items.length - 1 ? "" : "border-b border-[rgba(148,163,184,0.12)]"}
            >
              <h3 className="m-0">
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={pid}
                  onClick={() => setOpen(on ? -1 : i)}
                  className="el-faqq flex min-h-[76px] w-full cursor-pointer items-center justify-between gap-6 border-0 bg-transparent py-[18px] text-left text-[clamp(18px,1.8vw,22px)] leading-[1.25] font-medium tracking-[-0.01em] text-ice"
                >
                  <span>{q}</span>
                  <span
                    aria-hidden="true"
                    className={`mono inline-flex size-8 flex-none items-center justify-center rounded-full text-base transition-colors duration-200 ${
                      on ? "bg-accent text-[#04060C]" : "bg-[rgba(148,163,184,0.14)] text-ice"
                    }`}
                  >
                    {on ? "−" : "+"}
                  </span>
                </button>
              </h3>
              <Collapse open={on} id={pid}>
                <p className="m-0 pr-14 pb-[26px] text-base leading-[26px] text-[#AEB7C7]">{a}</p>
              </Collapse>
            </div>
          );
        })}
      </div>
    </section>
  );
}
