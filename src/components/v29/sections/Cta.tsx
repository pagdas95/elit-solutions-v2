import type { SectionProps } from "../types";
import { Words } from "../Words";

// Generated from the approved v29 prototype, then edited by hand.
export function Cta({ v, tx, flags, book = "#contact" }: SectionProps & { book?: string }) {
  void v;
  void flags;
  return (
    <section id="cta" aria-labelledby="cta-h" style={{ position: "relative", zIndex: "2", height: "min(100vh, 960px)", minHeight: "640px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 clamp(18px, 3vw, 40px)" }}>
      {" "}
      <div className="rv9" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "30px" }}>
        {" "}
        <h2 id="cta-h" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(66px, 13vw, 230px)", lineHeight: "0.84", letterSpacing: "-0.047em", fontWeight: "600", color: "#F2F5FA" }}>
          <Words text={tx("Let’s build\nyours.")} />
        </h2>
        {" "}
        <div className="fade" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px 20px", alignItems: "center" }}>
          <a className="mag pl bcy" href={book} data-cursor="Book" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "60px", padding: "0 30px", borderRadius: "999px", background: "#38E8FF", color: "#04060C", fontWeight: "600", fontSize: "17px", textDecoration: "none" }}>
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
            {"+357 96 666087"}
          </a>
        </div>
        {" "}
        <p className="fade">
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#AEB7C7" }}>
            {tx("We reply within one working day. No pitch, just a clear next step.")}
          </span>
        </p>
        {" "}
      </div>
    </section>
  );
}
