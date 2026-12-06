import type { SectionProps } from "../types";
import { Words } from "../Words";

// Generated from the approved v29 prototype, then edited by hand.
export function Hero({ v, tx, flags }: SectionProps) {
  void v;
  void flags;
  return (
    <section id="hero" aria-label={tx("Introduction")} style={{ position: "relative", zIndex: "2", height: "min(100vh, 1000px)", minHeight: "640px", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 clamp(18px, 3vw, 40px) clamp(28px, 4vw, 48px)" }}>
      {" "}
      <svg className="fallbackE" viewBox="-30 -20 175 175" aria-hidden="true" style={{ position: "absolute", right: "4%", top: "50%", transform: "translateY(-50%)", width: "min(44vw, 560px)", height: "auto" }}>
        <defs>
          <filter id="fg" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <polygon points="15,110.5 41.75,95 49.25,99.5 71.75,86.25 100,103 50.5,131.75" fill="#8B5CF6" filter="url(#fg)" />
        <polygon points="0.5,83 65,45.5 93.5,61.75 13,109 0.5,101.75" fill="#3B82F6" filter="url(#fg)" />
        <polygon points="0,38 63.5,0 100,21 72.5,37 63,31.5 0,68" fill="#38E8FF" filter="url(#fg)" />
      </svg>
      {" "}
      <div className="rv9 hero-in" style={{ position: "relative", maxWidth: "1500px" }}>
        {" "}
        <p style={{ marginBottom: "clamp(16px, 2vw, 26px)" }}>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#38E8FF" }}>
            {tx("Websites, bookings and automation in Cyprus")}
          </span>
        </p>
        {" "}
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(54px, 9.4vw, 168px)", lineHeight: "0.88", letterSpacing: "-0.043em", fontWeight: "600", color: "#F2F5FA", maxWidth: "12ch" }}>
          <Words text={tx("Websites that take bookings |and orders.")} />
        </h1>
        {" "}
      </div>
      {" "}
      <div className="rv9 hero-in" style={{ position: "relative", marginTop: "clamp(28px, 4vw, 48px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "24px", alignItems: "end" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          {" "}
          <p className="fade" style={{ maxWidth: "480px", fontSize: "clamp(17px, 1.4vw, 20px)", lineHeight: "1.55", color: "#AEB7C7" }}>
            {tx("Your customers enquire, book and order online, in Greek or English, and every request lands in one place. We build it, connect it and look after it.")}
          </p>
          {" "}
          <div className="fade" style={{ display: "flex", flexWrap: "wrap", gap: "12px 20px", alignItems: "center" }}>
            <a className="mag pl bcy" href="#contact" data-cursor="Book" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "56px", padding: "0 26px", borderRadius: "999px", background: "#38E8FF", color: "#04060C", fontWeight: "600", fontSize: "17px", textDecoration: "none" }}>
              {tx("Book a 20-minute call")}{" "}
              <svg className="arr" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a href="https://wa.me/35796666087" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#F2F5FA", textDecoration: "none", fontWeight: "500" }}>
              <span style={{ color: "#34D399", display: "inline-flex" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z" />
                </svg>
              </span>
              {tx("WhatsApp us")}
            </a>
          </div>
          {" "}
        </div>
        {" "}
        <div className="fade hero-meta" style={{ display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: "10px 26px" }}>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#34D399" }}>
            {tx("● Live with a Larnaca developer and a Limassol dairy")}
          </span>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#AEB7C7" }}>
            {tx("Written scope, fixed price")}
          </span>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#AEB7C7" }}>
            {tx("You own the code. English and Greek.")}
          </span>
        </div>
        {" "}
      </div>
    </section>
  );
}
