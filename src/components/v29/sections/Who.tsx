import type { SectionProps } from "../types";
import { Words } from "../Words";

// Generated from the approved v29 prototype, then edited by hand.
export function Who({ v, tx, flags }: SectionProps) {
  void v;
  void flags;
  return (
    <section id="who" aria-labelledby="who-h" style={{ position: "relative", zIndex: "2", padding: "clamp(110px, 12vw, 190px) clamp(18px, 3vw, 40px) clamp(70px, 8vw, 120px)", background: "linear-gradient(180deg, rgba(4,6,12,0) 0%, rgba(4,6,12,0.8) 16%, rgba(4,6,12,0.8) 100%)" }}>
      {" "}
      <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "clamp(40px, 6vw, 100px)", alignItems: "start" }}>
        {" "}
        <div className="rv9 whol" style={{ display: "flex", flexDirection: "column", gap: "24px", position: "sticky", top: "120px" }}>
          <h2 id="who-h" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(44px, 5.4vw, 92px)", lineHeight: "0.9", letterSpacing: "-0.042em", fontWeight: "600", color: "#F2F5FA" }}>
            <Words text={tx("Built for businesses that run on enquiries.")} />
          </h2>
          {" "}
          <p className="fade" style={{ fontSize: "19px", lineHeight: "1.6", color: "#AEB7C7", maxWidth: "470px" }}>
            {tx("Established Cypriot businesses where customers ask, book or order every day, and the admin is still done by hand.")}
          </p>
          {" "}
          <p className="fade" style={{ fontSize: "17px", color: "#F2F5FA" }}>
            {tx("Something else? If your customers send enquiries, it probably fits.")}{" "}
            <a className="tl" href="#contact" style={{ color: "#38E8FF", textDecoration: "none", fontWeight: "600" }}>
              {tx("Ask us")}
            </a>
          </p>
        </div>
        {" "}
        <div className="rv9 wholist">
          <article className="spot fade" style={{ position: "relative", padding: "clamp(24px, 2.4vw, 34px)", borderRadius: "28px", background: "rgba(12,16,28,0.78)", border: "1px solid rgba(148,163,184,0.16)", display: "flex", flexDirection: "column", gap: "14px", minHeight: "250px", overflow: "hidden" }}>
            {" "}
            <span className="spotg" aria-hidden="true" />
            {" "}
            <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#34D399" }}>
                {tx("● Live with a Larnaca developer")}
              </span>
            </div>
            {" "}
            <h3 style={{ position: "relative", marginTop: "auto", fontFamily: "var(--font-display)", fontSize: "clamp(26px, 2.3vw, 36px)", letterSpacing: "-0.032em", fontWeight: "600", lineHeight: "1", color: "#F2F5FA" }}>
              {tx("Property developers")}
            </h3>
            {" "}
            <p style={{ position: "relative", fontSize: "17px", lineHeight: "1.55", color: "#AEB7C7" }}>
              {tx("Unit availability, viewing bookings and buyer enquiries, in Greek and English.")}
            </p>
          </article>
          <article className="spot fade" style={{ position: "relative", padding: "clamp(24px, 2.4vw, 34px)", borderRadius: "28px", background: "rgba(12,16,28,0.78)", border: "1px solid rgba(148,163,184,0.16)", display: "flex", flexDirection: "column", gap: "14px", minHeight: "250px", overflow: "hidden" }}>
            {" "}
            <span className="spotg" aria-hidden="true" />
            {" "}
            <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#34D399" }}>
                {tx("● Live with a Limassol dairy")}
              </span>
            </div>
            {" "}
            <h3 style={{ position: "relative", marginTop: "auto", fontFamily: "var(--font-display)", fontSize: "clamp(26px, 2.3vw, 36px)", letterSpacing: "-0.032em", fontWeight: "600", lineHeight: "1", color: "#F2F5FA" }}>
              {tx("Food & trade producers")}
            </h3>
            {" "}
            <p style={{ position: "relative", fontSize: "17px", lineHeight: "1.55", color: "#AEB7C7" }}>
              {tx("Product catalogues and trade orders online, instead of phone calls and spreadsheets.")}
            </p>
          </article>
          <article className="spot fade" style={{ position: "relative", padding: "clamp(24px, 2.4vw, 34px)", borderRadius: "28px", background: "rgba(12,16,28,0.78)", border: "1px solid rgba(148,163,184,0.16)", display: "flex", flexDirection: "column", gap: "14px", minHeight: "250px", overflow: "hidden" }}>
            {" "}
            <span className="spotg" aria-hidden="true" />
            {" "}
            <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#AEB7C7" }}>
                {tx("Built for clinics")}
              </span>
            </div>
            {" "}
            <h3 style={{ position: "relative", marginTop: "auto", fontFamily: "var(--font-display)", fontSize: "clamp(26px, 2.3vw, 36px)", letterSpacing: "-0.032em", fontWeight: "600", lineHeight: "1", color: "#F2F5FA" }}>
              {tx("Clinics & services")}
            </h3>
            {" "}
            <p style={{ position: "relative", fontSize: "17px", lineHeight: "1.55", color: "#AEB7C7" }}>
              {tx("Online booking, automatic reminders and a calendar your whole team can see.")}
            </p>
          </article>
          <article className="spot fade" style={{ position: "relative", padding: "clamp(24px, 2.4vw, 34px)", borderRadius: "28px", background: "rgba(12,16,28,0.78)", border: "1px solid rgba(148,163,184,0.16)", display: "flex", flexDirection: "column", gap: "14px", minHeight: "250px", overflow: "hidden" }}>
            {" "}
            <span className="spotg" aria-hidden="true" />
            {" "}
            <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#AEB7C7" }}>
                {tx("Built for hotels and rentals")}
              </span>
            </div>
            {" "}
            <h3 style={{ position: "relative", marginTop: "auto", fontFamily: "var(--font-display)", fontSize: "clamp(26px, 2.3vw, 36px)", letterSpacing: "-0.032em", fontWeight: "600", lineHeight: "1", color: "#F2F5FA" }}>
              {tx("Tourism & hospitality")}
            </h3>
            {" "}
            <p style={{ position: "relative", fontSize: "17px", lineHeight: "1.55", color: "#AEB7C7" }}>
              {tx("Direct bookings and instant replies to guests, in their own language.")}
            </p>
          </article>
        </div>
      </div>
      {" "}
      <div className="rv9" style={{ maxWidth: "1400px", margin: "clamp(60px, 8vw, 120px) auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "0 clamp(20px, 3vw, 48px)" }}>
        <div className="fade" style={{ padding: "26px 0", borderTop: "1px solid rgba(148,163,184,0.16)", display: "flex", flexDirection: "column", gap: "8px" }}>
          <b style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 4.4vw, 70px)", letterSpacing: "-0.040em", fontWeight: "600", lineHeight: "1", color: "#F2F5FA" }}>
            {tx("EN + ΕΛ")}
          </b>
          <span style={{ fontSize: "15px", color: "#AEB7C7" }}>
            {tx("Greek & English on every site")}
          </span>
        </div>
        <div className="fade" style={{ padding: "26px 0", borderTop: "1px solid rgba(148,163,184,0.16)", display: "flex", flexDirection: "column", gap: "8px" }}>
          <b style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 4.4vw, 70px)", letterSpacing: "-0.040em", fontWeight: "600", lineHeight: "1", color: "#F2F5FA" }}>
            {tx("1 day")}
          </b>
          <span style={{ fontSize: "15px", color: "#AEB7C7" }}>
            {tx("Reply to every enquiry, on working days")}
          </span>
        </div>
        <div className="fade" style={{ padding: "26px 0", borderTop: "1px solid rgba(148,163,184,0.16)", display: "flex", flexDirection: "column", gap: "8px" }}>
          <b style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 4.4vw, 70px)", letterSpacing: "-0.040em", fontWeight: "600", lineHeight: "1", color: "#F2F5FA" }}>
            {"100%"}
          </b>
          <span style={{ fontSize: "15px", color: "#AEB7C7" }}>
            {tx("Of the code is yours once paid")}
          </span>
        </div>
        <div className="fade" style={{ padding: "26px 0", borderTop: "1px solid rgba(148,163,184,0.16)", display: "flex", flexDirection: "column", gap: "8px" }}>
          <b style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 4.4vw, 70px)", letterSpacing: "-0.040em", fontWeight: "600", lineHeight: "1", color: "#F2F5FA" }}>
            {tx("Fixed")}
          </b>
          <span style={{ fontSize: "15px", color: "#AEB7C7" }}>
            {tx("Price, agreed in writing before we start")}
          </span>
        </div>
      </div>
      {" "}
    </section>
  );
}
