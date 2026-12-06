import type { SectionProps } from "../types";
import { Words } from "../Words";

// Generated from the approved v29 prototype, then edited by hand.
export function Founder({ v, tx, flags }: SectionProps) {
  void v;
  void flags;
  return (
    <section id="about" aria-labelledby="about-h" style={{ position: "relative", zIndex: "3", background: "#05070F", padding: "clamp(40px, 5vw, 80px) clamp(18px, 3vw, 40px) clamp(100px, 11vw, 170px)" }}>
      {" "}
      <div className="rv9" style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 6vw, 100px)", alignItems: "start", paddingTop: "clamp(40px, 5vw, 70px)", borderTop: "1px solid rgba(148,163,184,0.16)" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#38E8FF" }}>
            {tx("A note from the founder")}
          </span>
          <h2 id="about-h" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4.2vw, 70px)", lineHeight: "0.9", letterSpacing: "-0.042em", fontWeight: "600", color: "#F2F5FA" }}>
            <Words text={tx("Software that fits how your business works, and a team that stays after launch.")} />
          </h2>
        </div>
        {" "}
        <div className="fade" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <p style={{ fontSize: "19px", lineHeight: "1.65", color: "#F2F5FA" }}>
            {tx("[Founder note, 80–120 words, from your story: who you are, why you started ElIT, and the promise that the person who scopes your project builds it and picks up the phone afterwards.]")}
          </p>
          {" "}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <svg width="40" height="53" viewBox="-2 -2 104 136" aria-hidden="true" style={{ flex: "none" }}>
              <polygon fill="#38E8FF" points="0,38 63.5,0 100,21 72.5,37 63,31.5 0,68" />
              <polygon fill="#3B82F6" points="0.5,83 65,45.5 93.5,61.75 13,109 0.5,101.75" />
              <polygon fill="#8B5CF6" points="15,110.5 41.75,95 49.25,99.5 71.75,86.25 100,103 50.5,131.75" />
            </svg>
            <div>
              <p style={{ fontWeight: "600", color: "#F2F5FA" }}>
                {tx("[Your name]")}
              </p>
              <p style={{ fontSize: "15px", color: "#AEB7C7" }}>
                {tx("Founder, ElIT Solutions")}
              </p>
            </div>
          </div>
          {" "}
          <a className="mag pl bd1" href="#contact" data-cursor="Book" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "54px", padding: "0 24px", borderRadius: "999px", border: "1px solid rgba(148,163,184,0.16)", color: "#F2F5FA", fontWeight: "600", textDecoration: "none" }}>
            {tx("Book a 20-minute call")}{" "}
            <svg className="arr" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
