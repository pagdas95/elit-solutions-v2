import type { SectionProps } from "../types";
import { LitWords } from "../Words";

// Generated from the approved v29 prototype, then edited by hand.
export function Manifesto({ v, tx, flags }: SectionProps) {
  void v;
  void flags;
  return (
    <section className="mani" aria-label={tx("The problem we fix")} style={{ position: "relative", zIndex: "3", height: "2200px", background: "#05070F" }}>
      {" "}
      <div style={{ position: "sticky", top: "0", height: "min(100vh, 920px)", display: "flex", alignItems: "center", padding: "0 clamp(18px, 3vw, 40px)" }}>
        {" "}
        <div style={{ maxWidth: "1300px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "30px" }}>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#38E8FF" }}>
            {tx("The problem we fix")}
          </span>
          {" "}
          <p className="mtext" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(34px, 4.6vw, 80px)", lineHeight: "1.06", letterSpacing: "-0.032em", fontWeight: "600" }}>
            <LitWords text={tx("Most businesses don’t lose customers because of the product. They lose them between a *missed* call, an *unanswered* *message* and a *spreadsheet* nobody updated. We build the *system* that closes those gaps.")} />
          </p>
        </div>
      </div>
    </section>
  );
}
