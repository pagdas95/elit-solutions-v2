import type { SectionProps } from "../types";

// Generated from the approved v29 prototype, then edited by hand.
export function Loader({ v, tx, flags }: SectionProps) {
  void v;
  void flags;
  return (
    <div id="loader" aria-hidden="true" style={{ position: "fixed", inset: "0", zIndex: "60", background: "#04060C", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "clamp(18px, 3vw, 40px)" }}>
      {" "}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#AEB7C7" }}>
          {tx("ElIT Solutions")}
        </span>
        <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#AEB7C7" }}>
          {tx("Websites, systems and automation")}
        </span>
      </div>
      {" "}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "20px" }}>
        <span id="lc" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(90px, 18vw, 260px)", lineHeight: "0.8", letterSpacing: "-0.043em", fontWeight: "600", color: "#F2F5FA" }}>
          {"000"}
        </span>
        <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#AEB7C7" }}>
          {tx("Loading")}
        </span>
      </div>
      {" "}
      <span id="lbar" style={{ position: "absolute", left: "0", bottom: "0", height: "2px", width: "0", background: "linear-gradient(90deg, #38E8FF, #3B82F6, #8B5CF6)" }} />
      {" "}
    </div>
  );
}
