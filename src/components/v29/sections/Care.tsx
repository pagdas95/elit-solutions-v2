import type { SectionProps } from "../types";
import { Words } from "../Words";

// Generated from the approved v29 prototype, then edited by hand.
export function Care({ v, tx, flags }: SectionProps) {
  void v;
  return (
    <section className="care29" aria-labelledby="care-h" data-nav="light" style={{ position: "relative", zIndex: "3", background: "#ECEEF3", color: "#0B0E15", padding: "0 clamp(18px, 3vw, 40px) clamp(100px, 11vw, 160px)" }}>
      {" "}
      <div style={{ maxWidth: "1400px", margin: "0 auto", paddingTop: "clamp(50px, 6vw, 90px)", borderTop: "1px solid #D3D7E0", display: "flex", flexDirection: "column", gap: "clamp(30px, 4vw, 56px)" }}>
        {" "}
        <div className="rv9" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "20px", alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 id="care-h" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5vw, 84px)", lineHeight: "0.9", letterSpacing: "-0.043em", fontWeight: "600" }}>
              <Words text={tx("The people who built it keep it running.")} />
            </h2>
          </div>
          {" "}
          <p className="fade" style={{ fontSize: "17px", lineHeight: "1.6", color: "#555C69", maxWidth: "460px" }}>
            {flags.pricing
              ? tx("Billed monthly. You own the code and the content either way.")
              : tx("Hosting, backups, security updates and changes, from the people who built it. You own the code and the content either way.")}
          </p>
        </div>
        {" "}
        {flags.pricing && (
        <div className="rv9" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "14px" }}>
            <div className="fade" style={{ position: "relative", padding: "28px", borderRadius: "28px", background: "#FFFFFF", color: "#0B0E15", border: "1px solid #D3D7E0", display: "flex", flexDirection: "column", gap: "14px" }}>
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#0B6F80" }}>
                  {tx("Essential")}
                </span>
              </div>
              {" "}
              <p style={{ fontFamily: "var(--font-display)", fontSize: "48px", letterSpacing: "-0.036em", fontWeight: "600", lineHeight: "1" }}>
                {"€49"}
                <span style={{ fontSize: "17px", fontWeight: "500", letterSpacing: "0", opacity: "0.75" }}>
                  {" "}{tx("/ month")}
                </span>
              </p>
              {" "}
              <p style={{ fontSize: "15px", lineHeight: "1.55", opacity: "1", color: "#555C69" }}>
                {tx("Hosting, daily backups, security updates and uptime monitoring.")}
              </p>
            </div>
            <div className="fade" style={{ position: "relative", padding: "28px", borderRadius: "28px", background: "#0B0E15", color: "#F2F5FA", border: "1px solid #0B0E15", display: "flex", flexDirection: "column", gap: "14px" }}>
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#38E8FF" }}>
                  {tx("Growth")}
                </span>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", padding: "4px 9px", borderRadius: "999px", background: "rgba(56,232,255,0.16)", color: "#38E8FF" }}>
                  {tx("Recommended")}
                </span>
              </div>
              {" "}
              <p style={{ fontFamily: "var(--font-display)", fontSize: "48px", letterSpacing: "-0.036em", fontWeight: "600", lineHeight: "1" }}>
                {"€149"}
                <span style={{ fontSize: "17px", fontWeight: "500", letterSpacing: "0", opacity: "0.75" }}>
                  {" "}{tx("/ month")}
                </span>
              </p>
              {" "}
              <p style={{ fontSize: "15px", lineHeight: "1.55", opacity: "0.82", color: "#F2F5FA" }}>
                {tx("Everything in Essential, plus content changes, small improvements and a monthly check-in.")}
              </p>
            </div>
            <div className="fade" style={{ position: "relative", padding: "28px", borderRadius: "28px", background: "#FFFFFF", color: "#0B0E15", border: "1px solid #D3D7E0", display: "flex", flexDirection: "column", gap: "14px" }}>
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#0B6F80" }}>
                  {tx("Partner")}
                </span>
              </div>
              {" "}
              <p style={{ fontFamily: "var(--font-display)", fontSize: "48px", letterSpacing: "-0.036em", fontWeight: "600", lineHeight: "1" }}>
                {"€390"}
                <span style={{ fontSize: "17px", fontWeight: "500", letterSpacing: "0", opacity: "0.75" }}>
                  {" "}{tx("/ month")}
                </span>
              </p>
              {" "}
              <p style={{ fontSize: "15px", lineHeight: "1.55", opacity: "1", color: "#555C69" }}>
                {tx("Everything in Growth, plus priority support, automation upkeep and a quarterly plan for what to build next.")}
              </p>
            </div>
          </div>
        )}
        <div className="rv9" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "14px" }}>
          {" "}
          <div className="fade grant29" style={{ padding: "30px", borderRadius: "28px", background: "#FFFFFF", border: "1px solid #D3D7E0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "22px", alignItems: "center" }}>
            <b style={{ fontFamily: "var(--font-display)", fontSize: "clamp(60px, 6vw, 96px)", letterSpacing: "-0.043em", fontWeight: "600", lineHeight: "0.9", color: "#0B6F80" }}>
              {"50%"}
            </b>
            <div>
              <p style={{ fontWeight: "600", fontSize: "19px" }}>
                {tx("Your project may qualify for government co-funding.")}
              </p>
              <p style={{ marginTop: "8px", fontSize: "15px", lineHeight: "1.55", color: "#555C69" }}>
                {tx("The Digital Upgrade scheme has covered 50% of eligible costs (70% in mountain and disadvantaged areas). Calls open from time to time and fill fast, so we check your eligibility and tell you when the next one opens.")}
              </p>
            </div>
          </div>
          {" "}
          <div className="fade" style={{ padding: "30px", borderRadius: "28px", background: "#0B0E15", color: "#F2F5FA", display: "flex", flexDirection: "column", gap: "14px", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#38E8FF" }}>
              {tx("Not ready for a call?")}
            </span>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 2.6vw, 40px)", letterSpacing: "-0.032em", fontWeight: "600", lineHeight: "1" }}>
              {tx("Get a Website & Operations Check.")}
            </p>
            <p style={{ fontSize: "15px", lineHeight: "1.55", color: "#AEB7C7" }}>
              {tx("We look at your website and how enquiries reach you, then send a short written report with three things you could fix first.")}
            </p>
            <a className="pl bcy" href="#contact" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", padding: "13px 20px", borderRadius: "999px", background: "#38E8FF", color: "#04060C", fontWeight: "600", textDecoration: "none" }}>
              {tx("Request the free check")}{" "}
              <svg className="arr" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
        {" "}
      </div>
    </section>
  );
}
