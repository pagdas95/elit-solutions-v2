import type { SectionProps } from "../types";
import { Words } from "../Words";

// Generated from the approved v29 prototype, then edited by hand.
export function Pricing({ v, tx, flags }: SectionProps) {
  void v;
  void flags;
  return (
    <section id="price" data-nav="light" aria-labelledby="price-h" style={{ position: "relative", zIndex: "3", background: "#ECEEF3", color: "#0B0E15", padding: "clamp(40px, 6vw, 80px) clamp(18px, 3vw, 40px) clamp(100px, 11vw, 170px)" }}>
      {" "}
      <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(460px, 100%), 1fr))", gap: "clamp(40px, 6vw, 96px)", alignItems: "start" }}>
        {" "}
        <div className="rv9" style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
          {" "}
          <h2 id="price-h" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(50px, 7vw, 120px)", lineHeight: "0.88", letterSpacing: "-0.043em", fontWeight: "600" }}>
            <Words text={tx("Know the cost before you call.")} />
          </h2>
          {" "}
          <div className="fade">
            <div className="est" style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "30px", borderRadius: "28px", background: "#FFFFFF", border: "1px solid #D3D7E0", boxShadow: "0 40px 80px -60px rgba(11,14,21,0.4)" }}>
              {" "}
              <p style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#555C69", marginTop: "6px" }}>
                {tx("1. What do you need?")}
              </p>
              {" "}
              <div role="group" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <button className="pl bd1" type="button" data-act="est-type" data-v="w" aria-pressed={v.est_type_w as "true" | "false"} style={{ fontSize: "15px", padding: "11px 16px", borderRadius: "999px", border: "1px solid #D3D7E0", background: "#FFFFFF", color: "#0B0E15" }}>
                  {tx("Website")}
                </button>
                <button className="pl bd1" type="button" data-act="est-type" data-v="ws" aria-pressed={v.est_type_ws as "true" | "false"} style={{ fontSize: "15px", padding: "11px 16px", borderRadius: "999px", border: "1px solid #D3D7E0", background: "#FFFFFF", color: "#0B0E15" }}>
                  {tx("Website + system")}
                </button>
                <button className="pl bd1" type="button" data-act="est-type" data-v="cs" aria-pressed={v.est_type_cs as "true" | "false"} style={{ fontSize: "15px", padding: "11px 16px", borderRadius: "999px", border: "1px solid #D3D7E0", background: "#FFFFFF", color: "#0B0E15" }}>
                  {tx("Custom system")}
                </button>
              </div>
              {" "}
              <p style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#555C69", marginTop: "6px" }}>
                {tx("2. Add-ons")}
              </p>
              {" "}
              <div role="group" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <button className="pl bd1" type="button" data-act="est-add" data-v="book" aria-pressed={v.est_add_book as "true" | "false"} style={{ fontSize: "15px", padding: "11px 16px", borderRadius: "999px", border: "1px solid #D3D7E0", background: "#FFFFFF", color: "#0B0E15" }}>
                  {tx("Online booking")}
                </button>
                <button className="pl bd1" type="button" data-act="est-add" data-v="auto" aria-pressed={v.est_add_auto as "true" | "false"} style={{ fontSize: "15px", padding: "11px 16px", borderRadius: "999px", border: "1px solid #D3D7E0", background: "#FFFFFF", color: "#0B0E15" }}>
                  {tx("Automation")}
                </button>
                <button className="pl bd1" type="button" data-act="est-add" data-v="el" aria-pressed={v.est_add_el as "true" | "false"} style={{ fontSize: "15px", padding: "11px 16px", borderRadius: "999px", border: "1px solid #D3D7E0", background: "#FFFFFF", color: "#0B0E15" }}>
                  {tx("Greek + English")}
                </button>
              </div>
              {" "}
              <p style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#555C69", marginTop: "6px" }}>
                {tx("3. After launch")}
              </p>
              {" "}
              <div role="group" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <button className="pl bd1" type="button" data-act="est-care" data-v="none" aria-pressed={v.est_care_none as "true" | "false"} style={{ fontSize: "15px", padding: "11px 16px", borderRadius: "999px", border: "1px solid #D3D7E0", background: "#FFFFFF", color: "#0B0E15" }}>
                  {tx("No care plan")}
                </button>
                <button className="pl bd1" type="button" data-act="est-care" data-v="ess" aria-pressed={v.est_care_ess as "true" | "false"} style={{ fontSize: "15px", padding: "11px 16px", borderRadius: "999px", border: "1px solid #D3D7E0", background: "#FFFFFF", color: "#0B0E15" }}>
                  {tx("Essential €49/mo")}
                </button>
                <button className="pl bd1" type="button" data-act="est-care" data-v="gro" aria-pressed={v.est_care_gro as "true" | "false"} style={{ fontSize: "15px", padding: "11px 16px", borderRadius: "999px", border: "1px solid #D3D7E0", background: "#FFFFFF", color: "#0B0E15" }}>
                  {tx("Growth €149/mo")}
                </button>
              </div>
              {" "}
              <div aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "10px", padding: "20px 22px", borderRadius: "16px", background: "#04060C", color: "#F2F5FA" }}>
                <span style={{ fontSize: "13px", opacity: "0.75" }}>
                  {tx("Indicative range")}
                </span>
                <b style={{ fontSize: "clamp(30px, 3.4vw, 44px)", letterSpacing: "-0.022em", lineHeight: "1.1" }}>
                  {v.estRange}
                </b>
                <span style={{ fontSize: "15px", opacity: "0.85" }}>
                  {v.estMeta}
                </span>
              </div>
              {" "}
              <p style={{ fontSize: "13px", color: "#555C69" }}>
                {tx("An estimate, not a quote. After a 20-minute call you get a written scope with a fixed price.")}
              </p>
              {" "}
            </div>
          </div>
          {" "}
        </div>
        {" "}
        <div className="rv9" style={{ display: "flex", flexDirection: "column", gap: "22px", paddingTop: "clamp(0px, 6vw, 120px)" }}>
          {" "}
          <ol className="fade" style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "1px solid #0B0E15" }}>
            <li style={{ display: "grid", gridTemplateColumns: "50px 1fr auto", gap: "14px", padding: "22px 0", borderBottom: "1px solid #D3D7E0", alignItems: "baseline" }}>
              <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", letterSpacing: "0.12em", color: "#0B6F80" }}>
                {"01"}
              </span>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "24px", letterSpacing: "-0.022em", fontWeight: "600" }}>
                {tx("20-minute call")}
              </span>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#555C69" }}>
                {tx("Free")}
              </span>
            </li>
            <li style={{ display: "grid", gridTemplateColumns: "50px 1fr auto", gap: "14px", padding: "22px 0", borderBottom: "1px solid #D3D7E0", alignItems: "baseline" }}>
              <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", letterSpacing: "0.12em", color: "#0B6F80" }}>
                {"02"}
              </span>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "24px", letterSpacing: "-0.022em", fontWeight: "600" }}>
                {tx("Written scope, fixed price")}
              </span>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#555C69" }}>
                {tx("3 working days")}
              </span>
            </li>
            <li style={{ display: "grid", gridTemplateColumns: "50px 1fr auto", gap: "14px", padding: "22px 0", borderBottom: "1px solid #D3D7E0", alignItems: "baseline" }}>
              <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", letterSpacing: "0.12em", color: "#0B6F80" }}>
                {"03"}
              </span>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "24px", letterSpacing: "-0.022em", fontWeight: "600" }}>
                {tx("Build with weekly previews")}
              </span>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#555C69" }}>
                {tx("4–10 weeks")}
              </span>
            </li>
            <li style={{ display: "grid", gridTemplateColumns: "50px 1fr auto", gap: "14px", padding: "22px 0", borderBottom: "1px solid #D3D7E0", alignItems: "baseline" }}>
              <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", letterSpacing: "0.12em", color: "#0B6F80" }}>
                {"04"}
              </span>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "24px", letterSpacing: "-0.022em", fontWeight: "600" }}>
                {tx("Launch, then care")}
              </span>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#555C69" }}>
                {tx("Ongoing")}
              </span>
            </li>
          </ol>
          {" "}
          <div className="fade" style={{ display: "flex", gap: "16px", alignItems: "center", padding: "20px", borderRadius: "16px", background: "#FFFFFF", border: "1px solid #D3D7E0" }}>
            <span style={{ width: "54px", height: "54px", borderRadius: "16px", background: "#04060C", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
              <svg width="24" height="31" viewBox="-2 -2 104 136" aria-hidden="true" style={{ flex: "none" }}>
                <polygon fill="#38E8FF" points="0,38 63.5,0 100,21 72.5,37 63,31.5 0,68" />
                <polygon fill="#3B82F6" points="0.5,83 65,45.5 93.5,61.75 13,109 0.5,101.75" />
                <polygon fill="#8B5CF6" points="15,110.5 41.75,95 49.25,99.5 71.75,86.25 100,103 50.5,131.75" />
              </svg>
            </span>
            <p style={{ fontSize: "15px", lineHeight: "1.5" }}>
              <b>
                {tx("[Your name], founder.")}
              </b>
              {" "}
              <span style={{ color: "#555C69" }}>
                {tx("The person who scopes your project builds it and answers the phone afterwards.")}
              </span>
            </p>
          </div>
          {" "}
          <div className="fade" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a className="mag pl" href="#contact" data-cursor="Book" style={{ flex: "1 1 220px", display: "inline-flex", justifyContent: "center", alignItems: "center", gap: "10px", minHeight: "58px", borderRadius: "999px", background: "#0B0E15", color: "#F2F5FA", fontWeight: "600", textDecoration: "none" }}>
              {tx("Book a 20-minute call")}{" "}
              <svg className="arr" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className="pl bd1" href="#cta" style={{ flex: "1 1 220px", display: "inline-flex", justifyContent: "center", alignItems: "center", minHeight: "58px", borderRadius: "999px", border: "1px solid #0B0E15", color: "#0B0E15", fontWeight: "600", textDecoration: "none" }}>
              {tx("Free website & operations check")}
            </a>
          </div>
          {" "}
        </div>
      </div>
    </section>
  );
}
