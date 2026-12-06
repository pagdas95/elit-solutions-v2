"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { makeTx } from "./copy";
import { motionOn, startHome } from "./engine";
import type { Flags, Vals } from "./types";
import { Loader } from "./sections/Loader";
import { Hero } from "./sections/Hero";
import { Who } from "./sections/Who";
import { Layers } from "./sections/Layers";
import { Demo } from "./sections/Demo";
import { Work } from "./sections/Work";
import { Manifesto } from "./sections/Manifesto";
import { Founder } from "./sections/Founder";
import { Pricing } from "./sections/Pricing";
import { Care } from "./sections/Care";
import { Cta } from "./sections/Cta";
import { Contact } from "./sections/Contact";
import { Cases } from "./sections/Cases";
import "./fw.css";
import "./home.css";

type State = {
  step: number;
  slot: string;
  demoLang: Lang;
  playing: boolean;
  hold: number;
  type: "w" | "ws" | "cs";
  add: { book: boolean; auto: boolean; el: boolean };
  care: "none" | "ess" | "gro";
};

/** The homepage from the approved v29 design: sections, demo and estimator state, motion engine. */
export function HomeV29({ lang }: { lang: Lang }) {
  const tx = useMemo(() => makeTx(lang), [lang]);
  const root = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>({
    step: 0,
    slot: "",
    demoLang: lang,
    playing: true,
    hold: 0,
    type: "ws",
    add: { book: false, auto: false, el: true },
    care: "ess",
  });
  const sRef = useRef(s);
  useEffect(() => {
    sRef.current = s;
  }, [s]);

  const flags: Flags = {
    pricing: process.env.NEXT_PUBLIC_SHOW_PRICING === "true",
    lang,
    email: site.contact.email,
    emailHref: site.contact.emailHref,
  };

  // Motion engine (loader, reveals, pins, WebGL E)
  useEffect(() => {
    if (!root.current) return;
    return startHome(root.current);
  }, []);

  // Demo autoplay: enquiry → reply → slots → booked, then loop
  useEffect(() => {
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {}
    if (reduce) {
      const t = setTimeout(() => setS((p) => ({ ...p, step: 3, slot: "12:30", playing: false })), 0);
      return () => clearTimeout(t);
    }
    const id = setInterval(() => {
      const c = sRef.current;
      if (!c.playing || !motionOn()) return;
      if (c.step < 2) setS({ ...c, step: c.step + 1 });
      else if (c.step === 2) setS({ ...c, step: 3, slot: "12:30" });
      else if (c.hold < 2) setS({ ...c, hold: c.hold + 1 });
      else setS({ ...c, step: 0, slot: "", hold: 0 });
    }, 2300);
    return () => clearInterval(id);
  }, []);

  const onClick = useCallback((e: React.MouseEvent) => {
    const t = (e.target as Element).closest?.("[data-act]");
    if (!t) return;
    const a = t.getAttribute("data-act");
    const val = t.getAttribute("data-v") || "";
    setS((p) => {
      if (a === "play") return { ...p, playing: !p.playing };
      if (a === "replay") return { ...p, step: 0, slot: "", playing: true, hold: 0 };
      if (a === "lang") return { ...p, demoLang: p.demoLang === "en" ? "el" : "en" };
      if (a === "slot") return p.step >= 2 ? { ...p, slot: val, step: 3, playing: false } : p;
      if (a === "est-type") return { ...p, type: val as State["type"] };
      if (a === "est-add") return { ...p, add: { ...p.add, [val]: !p.add[val as keyof State["add"]] } };
      if (a === "est-care") return { ...p, care: val as State["care"] };
      return p;
    });
  }, []);

  const v = vals(s, lang);

  return (
    <div id="top9" ref={root} onClick={onClick} className="home29">
      <canvas id="gl" aria-hidden="true" />
      <Loader v={v} tx={tx} flags={flags} />
      <Hero v={v} tx={tx} flags={flags} />
      <Who v={v} tx={tx} flags={flags} />
      <Layers v={v} tx={tx} flags={flags} />
      <Demo v={v} tx={tx} flags={flags} />
      <Work v={v} tx={tx} flags={flags} />
      <Manifesto v={v} tx={tx} flags={flags} />
      <Founder v={v} tx={tx} flags={flags} />
      {flags.pricing && <Pricing v={v} tx={tx} flags={flags} />}
      <Care v={v} tx={tx} flags={flags} />
      <Cta v={v} tx={tx} flags={flags} />
      <Contact v={v} tx={tx} flags={flags} />
      <Cases v={v} tx={tx} flags={flags} />
    </div>
  );
}

function vals(s: State, pageLang: Lang): Vals {
  const el = s.demoLang === "el";
  const steps = [
    ["Enquiry", "Ερώτηση"],
    ["Instant reply", "Άμεση απάντηση"],
    ["Pick a time", "Επιλογή ώρας"],
    ["Booked", "Κλείστηκε"],
  ];
  const slot = s.slot || "12:30";
  const v: Vals = {
    playLabel: s.playing ? (el ? "Παύση" : "Pause") : el ? "Αναπαραγωγή" : "Play",
    playPressed: s.playing ? "false" : "true",
    replayLabel: el ? "Από την αρχή" : "Replay",
    langLabel: el ? "EN" : "ΕΛ",
    autoLabel: el ? "αυτόματες απαντήσεις" : "auto-replies on",
    t0: el
      ? "Γεια σας! Είναι ακόμα διαθέσιμο το διαμέρισμα 2 υπνοδωματίων; Μπορώ να το δω την Πέμπτη;"
      : "Hi! Is the 2-bed still available? Could I see it on Thursday?",
    t1: el ? "Ναι, είναι διαθέσιμο. Διαλέξτε ώρα για την Πέμπτη:" : "Yes, it’s available. Pick a time on Thursday:",
    t3: (el ? "✓ Η επίσκεψη κλείστηκε · Πέμ " : "✓ Viewing booked · Thu ") + slot,
    t4: el ? "Μπήκε στο ημερολόγιο · στάλθηκε υπενθύμιση" : "Added to your calendar · reminder sent",
    phoneAria: el
      ? "Επίδειξη: ένας πελάτης ρωτά στο WhatsApp, παίρνει άμεση απάντηση και κλείνει επίσκεψη."
      : "Demo: a customer asks on WhatsApp, gets an instant reply and books a viewing.",
  };
  for (let i = 0; i < 4; i++) {
    v["st" + i] = i < s.step ? "done" : i === s.step ? "cur" : "";
    v["stl" + i] = steps[i][el ? 1 : 0];
    v["m" + i] = "msg " + (s.step >= i ? "on" : "off");
  }
  v.sA = "slot" + (s.step === 3 && slot === "10:00" ? " sel" : "");
  v.sB = "slot" + (s.step === 3 && slot === "12:30" ? " sel" : "");
  v.sC = "slot" + (s.step === 3 && slot === "16:00" ? " sel" : "");
  // estimator (only shown when pricing is switched on)
  const gr = pageLang === "el";
  const weeks = gr ? "εβδομάδες" : "weeks";
  const base = ({ w: [2800, 4200, `4–6 ${weeks}`], ws: [6500, 9500, `6–10 ${weeks}`], cs: [12000, 20000, `8–16 ${weeks}`] } as const)[s.type];
  let lo: number = base[0];
  let hi: number = base[1];
  if (s.add.book && s.type === "w") {
    lo += 1200;
    hi += 2000;
  }
  if (s.add.auto) {
    lo += 1500;
    hi += 3000;
  }
  if (s.add.el) {
    lo += 400;
    hi += 800;
  }
  const f = (n: number) => "€" + n.toLocaleString(gr ? "el-GR" : "en-GB");
  const care = gr
    ? { none: "", ess: " · μετά €49/μήνα φροντίδα", gro: " · μετά €149/μήνα φροντίδα" }[s.care]
    : { none: "", ess: " · then €49/month care", gro: " · then €149/month care" }[s.care];
  v.estRange = f(lo) + " – " + f(hi);
  v.estMeta = (gr ? "Συνήθως " : "Usually ") + base[2] + care;
  (["w", "ws", "cs"] as const).forEach((k) => (v["est_type_" + k] = s.type === k ? "true" : "false"));
  (["book", "auto", "el"] as const).forEach((k) => (v["est_add_" + k] = s.add[k] ? "true" : "false"));
  (["none", "ess", "gro"] as const).forEach((k) => (v["est_care_" + k] = s.care === k ? "true" : "false"));
  return v;
}
