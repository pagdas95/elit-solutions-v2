"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { Lang, T } from "@/lib/i18n";

const LAYERS: T<string[]> = {
  en: ["L1 · INTERFACE", "L2 · SYSTEMS", "L3 · INTELLIGENCE", "L3 · INTELLIGENCE"],
  el: ["L1 · ΔΙΕΠΑΦΗ", "L2 · ΣΥΣΤΗΜΑΤΑ", "L3 · ΕΥΦΥΪΑ", "L3 · ΕΥΦΥΪΑ"],
};

const TX = {
  en: {
    tabs: ["WEBSITE", "BOOKING", "AUTOMATION", "AI ASSISTANT"],
    staff: ["Maria", "Elena", "Sofia"],
    region: "What we build, a live demo that cycles automatically",
    live: "ELIT · LIVE DEMO",
    demo: "Demo",
    siteNav: "Services · Prices · Book",
    siteH1: "Your next set,",
    siteH2: "booked in a tap.",
    bookNow: "Book now",
    prices: "See prices",
    checks: "BUILD CHECKS",
    c1: "✓ MOBILE-FIRST",
    c2: "✓ SEO METADATA",
    c3: "✓ BOOKING LINKED",
    speed: "SPEED SCORE · DEMO",
    cal: "CALENDAR · FRI 21 NOV",
    staffN: "3 STAFF",
    newGel: "New · Gel",
    online: "ONLINE BOOKING",
    gel: "Gel manicure · Maria · 17:30",
    confirmed: "CONFIRMED · #EL-2047",
    booked: "Booked.",
    sms: "SMS REMINDER · THU 18:00",
    wf: "WORKFLOW · NEW ENQUIRY",
    trigger: "TRIGGER",
    t0: "Website form submitted",
    step: "STEP",
    t1: "Contact added to your CRM",
    t2: "Personal reply sent by email",
    t3: "Follow-up scheduled in 3 days",
    done: "✓ DONE",
    manual: "0 MANUAL STEPS",
    ai: "AI ASSISTANT · WEBSITE CHAT",
    dev: "IN DEVELOPMENT",
    q1: "Do you have anything Friday evening?",
    a1: "Yes: 17:30 with Maria or 19:00 with Elena. Shall I book 17:30?",
    q2: "Yes please.",
    a2: "Done. You're booked, and you'll get a reminder on Thursday.",
    play: "PLAY",
    pause: "PAUSE",
    playL: "Play the demo",
    pauseL: "Pause the demo",
    foot: "DEMO DATA · ONE STUDIO, FOUR LAYERS OF ONE SYSTEM",
  },
  el: {
    tabs: ["ΙΣΤΟΣΕΛΙΔΑ", "ΚΡΑΤΗΣΕΙΣ", "ΑΥΤΟΜΑΤΙΣΜΟΣ", "AI ΒΟΗΘΟΣ"],
    staff: ["Μαρία", "Ελένη", "Σοφία"],
    region: "Τι φτιάχνουμε: ζωντανή επίδειξη που αλλάζει αυτόματα",
    live: "ELIT · ΖΩΝΤΑΝΗ ΕΠΙΔΕΙΞΗ",
    demo: "Επίδειξη",
    siteNav: "Υπηρεσίες · Τιμές · Κράτηση",
    siteH1: "Το επόμενο ραντεβού,",
    siteH2: "με ένα άγγιγμα.",
    bookNow: "Κράτηση τώρα",
    prices: "Δείτε τιμές",
    checks: "ΕΛΕΓΧΟΙ",
    c1: "✓ ΠΡΩΤΑ ΓΙΑ ΚΙΝΗΤΑ",
    c2: "✓ SEO",
    c3: "✓ ΣΥΝΔΕΣΗ ΚΡΑΤΗΣΕΩΝ",
    speed: "ΤΑΧΥΤΗΤΑ · ΕΠΙΔΕΙΞΗ",
    cal: "ΗΜΕΡΟΛΟΓΙΟ · ΠΑΡ 21 ΝΟΕ",
    staffN: "3 ΑΤΟΜΑ",
    newGel: "Νέο · Gel",
    online: "ONLINE ΚΡΑΤΗΣΗ",
    gel: "Μανικιούρ gel · Μαρία · 17:30",
    confirmed: "ΕΠΙΒΕΒΑΙΩΘΗΚΕ · #EL-2047",
    booked: "Κλείστηκε.",
    sms: "SMS ΥΠΕΝΘΥΜΙΣΗ · ΠΕΜ 18:00",
    wf: "ΡΟΗ ΕΡΓΑΣΙΑΣ · ΝΕΟ ΜΗΝΥΜΑ",
    trigger: "ΕΝΑΥΣΜΑ",
    t0: "Υποβλήθηκε η φόρμα της ιστοσελίδας",
    step: "ΒΗΜΑ",
    t1: "Η επαφή προστέθηκε στο CRM σας",
    t2: "Στάλθηκε προσωπική απάντηση με email",
    t3: "Υπενθύμιση προγραμματίστηκε σε 3 μέρες",
    done: "✓ ΕΓΙΝΕ",
    manual: "0 ΧΕΙΡΟΚΙΝΗΤΑ ΒΗΜΑΤΑ",
    ai: "AI ΒΟΗΘΟΣ · CHAT ΙΣΤΟΣΕΛΙΔΑΣ",
    dev: "ΣΕ ΑΝΑΠΤΥΞΗ",
    q1: "Έχετε κάτι ελεύθερο Παρασκευή απόγευμα;",
    a1: "Ναι: 17:30 με τη Μαρία ή 19:00 με την Ελένη. Να κλείσω στις 17:30;",
    q2: "Ναι, παρακαλώ.",
    a2: "Έγινε. Η κράτησή σας είναι έτοιμη και θα λάβετε υπενθύμιση την Πέμπτη.",
    play: "ΕΝΑΡΞΗ",
    pause: "ΠΑΥΣΗ",
    playL: "Έναρξη επίδειξης",
    pauseL: "Παύση επίδειξης",
    foot: "ΔΕΔΟΜΕΝΑ ΕΠΙΔΕΙΞΗΣ · ΕΝΑ ΣΤΟΥΝΤΙΟ, ΤΕΣΣΕΡΑ ΕΠΙΠΕΔΑ ΕΝΟΣ ΣΥΣΤΗΜΑΤΟΣ",
  },
} satisfies T<object>;
const TICK = 1100;

const mono = "mono";

/** The live systems panel: one scene per service, cycles automatically. */
export function HeroDemo({ lang }: { lang: Lang }) {
  const tx = TX[lang];
  const [{ scene, sub }, setDemo] = useState({ scene: 0, sub: 3 });
  const reduce = useReducedMotion();
  const [userPaused, setPaused] = useState<boolean | null>(null);
  const paused = userPaused ?? !!reduce; // reduced motion: start paused
  const boxRef = useRef<HTMLDivElement>(null);
  const visible = useRef(true);

  useEffect(() => {
    const io = new IntersectionObserver((en) => (visible.current = en[0].isIntersecting), {
      threshold: 0.05,
    });
    if (boxRef.current) io.observe(boxRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      if (!visible.current || document.hidden) return;
      setDemo((d) => (d.sub + 1 > 4 ? { scene: (d.scene + 1) % 4, sub: 0 } : { ...d, sub: d.sub + 1 }));
    }, TICK);
    return () => clearInterval(id);
  }, [paused]);

  const o = (n: number) => ({ opacity: sub >= n ? 1 : 0.12 });
  const sv = (k: number) => {
    const on = k === scene;
    return {
      "aria-hidden": !on,
      className: "el-layer-scene",
      style: {
        opacity: on ? 1 : 0,
        visibility: on ? ("visible" as const) : ("hidden" as const),
        transform: `translateY(${on ? 0 : 8}px)`,
      },
    };
  };

  return (
    <div ref={boxRef} className="el-rise min-w-0 flex-[1.3_1_580px] [animation-delay:460ms]">
      <div
        role="region"
        aria-label={tx.region}
        className="overflow-hidden rounded-[20px] border border-line bg-panel shadow-[0_0_0_1px_var(--color-line),0_40px_120px_-40px_var(--glow)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-3 pr-3.5 pl-[18px]">
          <span className={`${mono} inline-flex items-center gap-2 text-[11px] text-mute`}>
            <span className="size-[7px] rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
            {tx.live}
          </span>
          <div role="tablist" aria-label={tx.demo} className="flex flex-wrap gap-1">
            {tx.tabs.map((label, i) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={i === scene}
                onClick={() => setDemo({ scene: i, sub: 3 })}
                className={`${mono} min-h-[34px] cursor-pointer rounded-md border-0 px-3 text-[11px] transition-colors duration-200 ${
                  i === scene ? "bg-high text-ice" : "bg-transparent text-mute2 hover:text-fg2"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative box-border h-[420px] overflow-hidden px-[22px] pt-[22px] pb-16">
          {/* L1 · Website */}
          <div {...sv(0)}>
            <div className="flex h-full flex-col gap-4 sm:flex-row">
              <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-line2 bg-raised">
                <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
                  <span className="size-[7px] rounded-full bg-line2" />
                  <span className="size-[7px] rounded-full bg-line2" />
                  <span className="size-[7px] rounded-full bg-line2" />
                  <span className={`${mono} ml-2 rounded-md bg-high px-2.5 py-1 text-[10px] text-mute`}>
                    studionails.cy
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3.5 p-[22px]">
                  <div className="flex justify-between text-[10.5px] text-mute">
                    <span className="font-bold text-ice">STUDIO NAILS</span>
                    <span>{tx.siteNav}</span>
                  </div>
                  <div className="display text-[32px] leading-[0.88] tracking-[-0.02em] text-ice sm:text-[46px]">
                    {tx.siteH1}
                    <br />
                    <span className="text-mute2">{tx.siteH2}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="rounded-md bg-accent px-3 py-2 text-[11px] font-semibold text-midnight">{tx.bookNow}</span>
                    <span className="rounded-md border border-line2 px-3 py-2 text-[11px] text-fg2">{tx.prices}</span>
                  </div>
                  <div className="mt-auto grid grid-cols-3 gap-2">
                    <div className="h-14 rounded-lg bg-high" />
                    <div className="h-14 rounded-lg bg-high" />
                    <div className="h-14 rounded-lg bg-high" />
                  </div>
                </div>
              </div>
              <div className={`${mono} hidden flex-[0_0_170px] flex-col gap-2 text-[10.5px] sm:flex`}>
                <span className="text-mute3">{tx.checks}</span>
                <span data-o style={o(1)} className="rounded-lg bg-raised px-3 py-2.5 text-fg2">{tx.c1}</span>
                <span data-o style={o(2)} className="rounded-lg bg-raised px-3 py-2.5 text-fg2">{tx.c2}</span>
                <span data-o style={o(3)} className="rounded-lg bg-raised px-3 py-2.5 text-fg2">{tx.c3}</span>
                <span data-o style={o(3)} className="mt-auto rounded-lg border border-accent p-3 text-ice">
                  <span className="block text-mute">{tx.speed}</span>
                  <span className="display block text-[40px] leading-none tracking-normal text-accent">98</span>
                </span>
              </div>
            </div>
          </div>

          {/* L2 · Booking */}
          <div {...sv(1)}>
            <div className="flex h-full flex-col gap-4 sm:flex-row">
              <div className="hidden min-w-0 flex-1 flex-col gap-3 sm:flex">
                <div className={`${mono} flex justify-between text-[10.5px] text-mute`}>
                  <span>{tx.cal}</span>
                  <span>{tx.staffN}</span>
                </div>
                <div className="grid grid-cols-[52px_repeat(3,minmax(0,1fr))] gap-1.5 text-[11px] text-mute">
                  <span />
                  {tx.staff.map((n) => (
                    <span key={n} className="text-fg2">{n}</span>
                  ))}
                  {[
                    ["16:00", 1, 1, 0],
                    ["17:00", 1, 0, 1],
                    ["17:30", 2, 0, 0],
                    ["18:15", 0, 1, 0],
                    ["19:00", 0, 0, 1],
                  ].map(([time, ...cells]) => (
                    <Row key={time as string} time={time as string} cells={cells as number[]} newStyle={o(1)} newLabel={tx.newGel} />
                  ))}
                </div>
              </div>
              <div className="flex flex-auto flex-col gap-2.5 sm:flex-[0_0_190px]">
                <div data-o style={o(1)} className="rounded-[10px] border border-line2 bg-raised p-3">
                  <p className={`${mono} m-0 mb-1 text-[10px] text-mute`}>{tx.online}</p>
                  <p className="m-0 text-[13px] leading-[18px] text-ice">{tx.gel}</p>
                </div>
                <div data-o style={o(2)} className="rounded-[10px] bg-ice p-3 text-midnight">
                  <p className={`${mono} m-0 mb-1 text-[10px]`}>{tx.confirmed}</p>
                  <p className="display m-0 text-[26px] leading-none tracking-normal">{tx.booked}</p>
                </div>
                <p data-o style={o(3)} className={`${mono} m-0 text-[10.5px] text-mute`}>
                  {tx.sms}
                </p>
              </div>
            </div>
          </div>

          {/* L3 · Automation */}
          <div {...sv(2)}>
            <div className="flex h-full flex-col gap-2.5">
              <p className={`${mono} m-0 mb-1 text-[10.5px] text-mute`}>{tx.wf}</p>
              <Flow tag={tx.trigger} tagClass="text-accent" text={tx.t0} right="09:41:02" rightClass="text-mute" />
              <Link_ />
              <Flow style={o(1)} tag={`${tx.step} 1`} text={tx.t1} right={tx.done} />
              <Link_ />
              <Flow style={o(2)} tag={`${tx.step} 2`} text={tx.t2} right={tx.done} />
              <Link_ />
              <Flow
                style={o(3)}
                tag={`${tx.step} 3`}
                tagClass="text-accent"
                text={tx.t3}
                right={tx.manual}
                rightClass="text-ice"
                hot
              />
            </div>
          </div>

          {/* L3 · AI assistant */}
          <div {...sv(3)}>
            <div className="flex h-full flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <p className={`${mono} m-0 text-[10.5px] text-mute`}>{tx.ai}</p>
                <span className={`${mono} rounded-full border border-line2 px-2.5 py-1 text-[10px] text-fg2`}>
                  {tx.dev}
                </span>
              </div>
              <Bubble me>{tx.q1}</Bubble>
              <Bubble style={o(1)}>{tx.a1}</Bubble>
              <Bubble me style={o(2)}>{tx.q2}</Bubble>
              <Bubble style={o(3)} hot>
                {tx.a2}
              </Bubble>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? tx.playL : tx.pauseL}
            className={`el-btn-dark ${mono} absolute right-3.5 bottom-3.5 min-h-9 cursor-pointer rounded-full border border-line2 bg-panel px-3.5 text-[11px] text-ice`}
          >
            {paused ? tx.play : tx.pause}
          </button>
        </div>

        <div className="grid grid-cols-4 border-t border-line">
          {LAYERS[lang].map((layer, i) => {
            const on = i === scene;
            return (
              <div
                key={i}
                className={`${mono} relative -mt-px border-t-2 border-r border-line px-3.5 py-3 text-[10px] ${
                  on ? "text-fg2" : "text-mute3"
                } last:border-r-0`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 left-0 h-0.5 bg-accent"
                  style={{
                    width: `${on ? Math.round(((sub + 1) / 5) * 100) : 0}%`,
                    transition: `width ${on && sub > 0 && !paused ? TICK : 0}ms linear`,
                  }}
                />
                {layer}
              </div>
            );
          })}
        </div>
      </div>
      <p className={`${mono} mx-0.5 mt-3 mb-0 text-[11px] text-mute2`}>
        {tx.foot}
      </p>
    </div>
  );
}

function Row({
  time,
  cells,
  newStyle,
  newLabel,
}: {
  time: string;
  cells: number[];
  newStyle: React.CSSProperties;
  newLabel: string;
}) {
  return (
    <>
      <span>{time}</span>
      {cells.map((c, i) =>
        c === 2 ? (
          <span
            key={i}
            data-o
            style={newStyle}
            className="flex h-[34px] items-center rounded-md border border-accent bg-accent-soft px-2 text-ice"
          >
            {newLabel}
          </span>
        ) : (
          <span key={i} className={`h-[34px] rounded-md ${c ? "bg-high" : ""}`} />
        ),
      )}
    </>
  );
}

function Link_() {
  return <div aria-hidden="true" className="ml-[26px] h-3 w-px bg-line2" />;
}

function Flow({
  tag,
  text,
  right,
  tagClass = "text-mute",
  rightClass = "text-fg2",
  hot,
  style,
}: {
  tag: string;
  text: string;
  right: string;
  tagClass?: string;
  rightClass?: string;
  hot?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      data-o
      style={style}
      className={`flex items-center gap-3.5 rounded-[10px] border px-4 py-3.5 ${
        hot ? "border-accent bg-accent-soft" : "border-line2 bg-raised"
      }`}
    >
      <span className={`mono text-[10.5px] ${tagClass}`}>{tag}</span>
      <span className="flex-1 text-sm text-ice">{text}</span>
      <span className={`mono hidden text-[10.5px] sm:inline ${rightClass}`}>{right}</span>
    </div>
  );
}

function Bubble({
  me,
  hot,
  style,
  children,
}: {
  me?: boolean;
  hot?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  if (me)
    return (
      <div
        data-o
        style={style}
        className="max-w-[72%] self-end rounded-[14px_14px_4px_14px] bg-high px-3.5 py-[11px] text-sm leading-5 text-ice"
      >
        {children}
      </div>
    );
  return (
    <div data-o style={style} className="flex max-w-[80%] gap-2.5 self-start">
      <span className="size-[26px] flex-none rounded-lg border border-accent bg-accent-soft" />
      <div
        className={`rounded-[14px_14px_14px_4px] border px-3.5 py-[11px] text-sm leading-5 text-ice ${
          hot ? "border-accent bg-accent-soft" : "border-line2 bg-raised"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
