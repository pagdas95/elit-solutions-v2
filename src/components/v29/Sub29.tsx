"use client";

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { makeTx } from "./copy";
import { startHome } from "./engine";
import { Cta } from "./sections/Cta";
import type { Flags, Vals } from "./types";
import "./fw.css";
import "./home.css";

/**
 * Shell for inner pages, so they read as the same site as the homepage:
 * the same WebGL E (beside the hero, then behind the closing call to action),
 * the same word reveals and the same "Let's build yours." ending.
 */
export function Sub29({ lang, book, children }: { lang: Lang; book: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const tx = useMemo(() => makeTx(lang), [lang]);
  useEffect(() => {
    if (!root.current) return;
    return startHome(root.current, { quick: true, sub: true });
  }, []);
  const flags: Flags = { pricing: false, lang, email: site.contact.email, emailHref: site.contact.emailHref };
  return (
    <div id="top9" ref={root} className="sub29">
      <canvas id="gl" aria-hidden="true" />
      {children}
      <Cta v={{} as Vals} tx={tx} flags={flags} book={book} />
    </div>
  );
}
