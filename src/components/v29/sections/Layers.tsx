import type { SectionProps } from "../types";

// Generated from the approved v29 prototype, then edited by hand.
export function Layers({ v, tx, flags }: SectionProps) {
  void v;
  return (
    <section id="layers" aria-labelledby="layers-h" style={{ position: "relative", zIndex: "2", height: "2700px" }}>
      {" "}
      <div className="pin" style={{ position: "sticky", top: "0", height: "min(100vh, 960px)", padding: "100px clamp(18px, 3vw, 40px) 30px", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", alignItems: "stretch" }}>
        {" "}
        <div style={{ position: "relative", height: "100%", minHeight: "440px" }}>
          {" "}
          <div style={{ position: "absolute", top: "0", left: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#38E8FF" }}>
              {tx("What we build")}
            </span>
            <h2 id="layers-h" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 2vw, 30px)", letterSpacing: "-0.022em", fontWeight: "600", color: "#F2F5FA" }}>
              {tx("Three layers. One system.")}
            </h2>
          </div>
          {" "}
          <div className="lp lp0" style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", justifyContent: "center", gap: "22px" }}>
            {" "}
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#38E8FF" }}>
              {tx("Layer 1 of 3")}
            </span>
            {" "}
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(64px, 9vw, 150px)", lineHeight: "0.86", letterSpacing: "-0.043em", fontWeight: "600", color: "#F2F5FA" }}>
              {tx("Website")}
              <span style={{ color: "#38E8FF" }}>
                {"."}
              </span>
            </h3>
            {" "}
            <p style={{ maxWidth: "440px", fontSize: "clamp(17px, 1.4vw, 20px)", lineHeight: "1.55", color: "#AEB7C7" }}>
              {tx("Fast, bilingual websites that explain what you do and turn visitors into enquiries.")}
            </p>
            {" "}
            {flags.pricing && (
              <p style={{ display: "flex", gap: "18px", alignItems: "baseline" }}>
                <b style={{ fontSize: "19px", fontWeight: "600", color: "#F2F5FA" }}>
                  {tx("from €2,800")}
                </b>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#AEB7C7" }}>
                  {tx("4–6 weeks")}
                </span>
              </p>
            )}
            {" "}
          </div>
          <div className="lp lp1" style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", justifyContent: "center", gap: "22px" }}>
            {" "}
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#3B82F6" }}>
              {tx("Layer 2 of 3")}
            </span>
            {" "}
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(64px, 9vw, 150px)", lineHeight: "0.86", letterSpacing: "-0.043em", fontWeight: "600", color: "#F2F5FA" }}>
              {tx("System")}
              <span style={{ color: "#3B82F6" }}>
                {"."}
              </span>
            </h3>
            {" "}
            <p style={{ maxWidth: "440px", fontSize: "clamp(17px, 1.4vw, 20px)", lineHeight: "1.55", color: "#AEB7C7" }}>
              {tx("Bookings, quotes, trade orders and unit availability in one place, connected to your website, so nothing lives in a spreadsheet.")}
            </p>
            {" "}
            {flags.pricing && (
              <p style={{ display: "flex", gap: "18px", alignItems: "baseline" }}>
                <b style={{ fontSize: "19px", fontWeight: "600", color: "#F2F5FA" }}>
                  {tx("from €6,500 with website")}
                </b>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#AEB7C7" }}>
                  {tx("6–10 weeks")}
                </span>
              </p>
            )}
            {" "}
          </div>
          <div className="lp lp2" style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", justifyContent: "center", gap: "22px" }}>
            {" "}
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#A78BFA" }}>
              {tx("Layer 3 of 3")}
            </span>
            {" "}
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(64px, 9vw, 150px)", lineHeight: "0.86", letterSpacing: "-0.043em", fontWeight: "600", color: "#F2F5FA" }}>
              {tx("Automation")}
              <span style={{ color: "#8B5CF6" }}>
                {"."}
              </span>
            </h3>
            {" "}
            <p style={{ maxWidth: "440px", fontSize: "clamp(17px, 1.4vw, 20px)", lineHeight: "1.55", color: "#AEB7C7" }}>
              {tx("Instant replies, follow-ups and reminders, so no enquiry waits until morning. A person always stays in control.")}
            </p>
            {" "}
            {flags.pricing && (
              <p style={{ display: "flex", gap: "18px", alignItems: "baseline" }}>
                <b style={{ fontSize: "19px", fontWeight: "600", color: "#F2F5FA" }}>
                  {tx("from €1,500")}
                </b>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#AEB7C7" }}>
                  {tx("1–3 weeks")}
                </span>
              </p>
            )}
            {" "}
          </div>
          {" "}
          <div style={{ position: "absolute", left: "0", bottom: "0", right: "10%", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <div style={{ height: "2px", background: "rgba(148,163,184,0.16)", borderRadius: "8px", overflow: "hidden" }}>
              <span className="lbar" style={{ display: "block", height: "100%", width: "0%", background: "linear-gradient(90deg, #38E8FF, #3B82F6, #8B5CF6)" }} />
            </div>
            {" "}
            <p style={{ fontSize: "15px", color: "#AEB7C7" }}>
              {flags.pricing && (
                <>
                  <b style={{ color: "#F2F5FA", fontWeight: "600" }}>{tx("+ Care plans from €49/month.")}</b>{" "}
                </>
              )}
              {tx("The people who built it keep it fast, secure and current.")}
            </p>
            {" "}
          </div>
        </div>
        {" "}
        <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <svg className="fallbackE2" viewBox="-30 -60 175 255" style={{ width: "min(36vw, 460px)", height: "auto" }}>
            <defs>
              <filter id="fg2" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.5" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <g transform="translate(10,40)">
              <polygon points="15,110.5 41.75,95 49.25,99.5 71.75,86.25 100,103 50.5,131.75" fill="#8B5CF6" filter="url(#fg2)" />
            </g>
            <polygon points="0.5,83 65,45.5 93.5,61.75 13,109 0.5,101.75" fill="#3B82F6" filter="url(#fg2)" />
            <g transform="translate(-10,-40)">
              <polygon points="0,38 63.5,0 100,21 72.5,37 63,31.5 0,68" fill="#38E8FF" filter="url(#fg2)" />
            </g>
          </svg>
        </div>
        {" "}
      </div>
    </section>
  );
}
