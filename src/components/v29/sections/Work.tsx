import Link from "next/link";
import { lhref } from "@/lib/i18n";
import type { SectionProps } from "../types";
import { LineWords } from "../Words";

// Generated from the approved v29 prototype, then edited by hand.
export function Work({ v, tx, flags }: SectionProps) {
  void v;
  return (
    <section className="fw" id="work" aria-labelledby="work-h" data-nav="light" style={{ position: "relative", zIndex: "3", background: "#EEF0F6", color: "#0B0E15", borderRadius: "clamp(28px, 4vw, 56px) clamp(28px, 4vw, 56px) 0 0", padding: "clamp(110px, 11vw, 170px) clamp(18px, 3vw, 40px) clamp(90px, 9vw, 140px)" }}>
      {" "}
      <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
        {" "}
        <div className="fwhead" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(240px, 330px)", gap: "32px", alignItems: "end" }}>
          {" "}
          <h2 className="fwt" id="work-h" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(64px, 9.4vw, 172px)", lineHeight: "0.86", letterSpacing: "-0.05em", fontWeight: "500", color: "#0B0E15" }}>
            <LineWords text={tx("Featured work")} />
          </h2>
          {" "}
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "15px", lineHeight: "1.55", color: "#4A5162", paddingBottom: "1.1em" }}>
            {tx("Two Cypriot businesses running on websites and systems we built and still look after, and a demo of the system we build behind them.")}
          </p>
        </div>
        {" "}
        <div className="fwgrid" style={{ marginTop: "clamp(40px, 5vw, 76px)", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "clamp(44px, 5vw, 80px) clamp(20px, 2.2vw, 32px)" }}>
          {" "}
          <article className="fwi" style={{ position: "relative" }}>
            {" "}
            <div className="fwk">
              <div className="fwm" style={{ position: "relative", borderRadius: "16px", overflow: "hidden", aspectRatio: "16 / 10.4", background: "#0A0E17" }}>
                <div className="fwp" style={{ position: "absolute", inset: "-6% 0" }}>
                  <video className="fwimg fwv" src="/work/prop.mp4" poster="/work/prop-poster.jpg" muted loop playsInline preload="metadata" aria-label={tx("Scrolling through the live A.D Homeshelter homepage: Livadia Apartments, the company introduction and available two-bedroom apartments")} />
                </div>
                <span className="fwpill" style={{ position: "absolute", top: "16px", left: "16px", zIndex: "1", display: "inline-flex", alignItems: "center", gap: "7px", padding: "6px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.92)", color: "#0B0E15", fontFamily: "var(--font-sans)", fontSize: "13px", fontWeight: "500" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "8px", background: "#12B76A" }} />
                  {tx("Live")}
                </span>
              </div>
            </div>
            {" "}
            <p className="fwtags" style={{ marginTop: "18px", fontFamily: "var(--font-sans)", fontSize: "15px", color: "#4A5162" }}>
              {tx("Website • project pages • unit availability • Greek and English")}
            </p>
            {" "}
            <h3 className="fwh" style={{ marginTop: "4px", fontFamily: "var(--font-display)", fontSize: "clamp(30px, 2.9vw, 48px)", lineHeight: "1.05", letterSpacing: "-0.035em", fontWeight: "500", color: "#0B0E15" }}>
              <Link className="fwbtn" href={lhref(flags.lang, "/work/property-developer")} aria-label={tx("Property developer, Larnaca: open the project")}>
                <span className="fwarr" aria-hidden="true">
                  {"→"}
                </span>
                <span>
                  {tx("Property developer, Larnaca")}
                </span>
              </Link>
            </h3>
            {" "}
          </article>
          <article className="fwi" style={{ position: "relative" }}>
            {" "}
            <div className="fwk">
              <div className="fwm" style={{ position: "relative", borderRadius: "16px", overflow: "hidden", aspectRatio: "16 / 10.4", background: "#0A0E17" }}>
                <div className="fwp" style={{ position: "absolute", inset: "-6% 0" }}>
                  <video className="fwimg fwv" src="/work/dairy.mp4" poster="/work/dairy-poster.jpg" muted loop playsInline preload="metadata" aria-label={tx("Scrolling through the live G.&I. Kesés homepage, in Greek: PDO halloumi, the family story since 1974 and the product range")} />
                </div>
                <span className="fwpill" style={{ position: "absolute", top: "16px", left: "16px", zIndex: "1", display: "inline-flex", alignItems: "center", gap: "7px", padding: "6px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.92)", color: "#0B0E15", fontFamily: "var(--font-sans)", fontSize: "13px", fontWeight: "500" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "8px", background: "#12B76A" }} />
                  {tx("Live")}
                </span>
              </div>
            </div>
            {" "}
            <p className="fwtags" style={{ marginTop: "18px", fontFamily: "var(--font-sans)", fontSize: "15px", color: "#4A5162" }}>
              {tx("Website • catalogue • product pages • Greek and English")}
            </p>
            {" "}
            <h3 className="fwh" style={{ marginTop: "4px", fontFamily: "var(--font-display)", fontSize: "clamp(30px, 2.9vw, 48px)", lineHeight: "1.05", letterSpacing: "-0.035em", fontWeight: "500", color: "#0B0E15" }}>
              <Link className="fwbtn" href={lhref(flags.lang, "/work/family-dairy")} aria-label={tx("Family dairy, Limassol: open the project")}>
                <span className="fwarr" aria-hidden="true">
                  {"→"}
                </span>
                <span>
                  {tx("Family dairy, Limassol")}
                </span>
              </Link>
            </h3>
            {" "}
          </article>
          <article className="fwi" style={{ position: "relative" }}>
            {" "}
            <div className="fwk">
              <div className="fwm" style={{ position: "relative", borderRadius: "16px", overflow: "hidden", aspectRatio: "16 / 10.4", background: "#0A0E17" }}>
                <div className="fwp" style={{ position: "absolute", inset: "-6% 0" }}>
                  <div className="fwimg hmock" style={{ height: "100%" }}>
                    <div style={{ aspectRatio: "1556 / 772", maxHeight: "100%", display: "grid", gridTemplateColumns: "26% 1fr", background: "#0B1020", color: "#E6ECF7", fontSize: "13px", textAlign: "left" }}>
                      {" "}
                      <div style={{ borderRight: "1px solid #1B2438", padding: "18px 16px", display: "flex", flexDirection: "column", gap: "6px" }}>
                        {" "}
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                          <span style={{ width: "24px", height: "24px", borderRadius: "8px", background: "linear-gradient(135deg, #38E8FF, #3B82F6)", display: "grid", placeItems: "center", fontWeight: "700", color: "#04060C", fontSize: "13px" }}>
                            {tx("S")}
                          </span>
                          <span style={{ fontWeight: "600" }}>
                            {tx("Seaview Homes")}
                          </span>
                        </div>
                        {" "}
                        <span style={{ display: "flex", justifyContent: "space-between", padding: "7px 9px", borderRadius: "8px", background: "rgba(59,130,246,0.16)", color: "#fff" }}>
                          {tx("Bookings")}
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px" }}>
                            {"7"}
                          </span>
                        </span>
                        <span style={{ display: "flex", justifyContent: "space-between", padding: "7px 9px", borderRadius: "8px", color: "#8E99AC" }}>
                          {tx("Enquiries")}
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px" }}>
                            {"3"}
                          </span>
                        </span>
                        <span style={{ display: "flex", justifyContent: "space-between", padding: "7px 9px", borderRadius: "8px", color: "#8E99AC" }}>
                          {tx("Units")}
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px" }}>
                            {"24"}
                          </span>
                        </span>
                        <span style={{ display: "flex", justifyContent: "space-between", padding: "7px 9px", borderRadius: "8px", color: "#8E99AC" }}>
                          {tx("Reminders")}
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px" }}>
                            {tx("auto")}
                          </span>
                        </span>
                        {" "}
                        <span className="mono" style={{ marginTop: "auto", padding: "10px", borderRadius: "8px", background: "rgba(18,183,106,0.12)", color: "#6EE7B7", fontFamily: "var(--font-mono)", fontSize: "10px", lineHeight: "1.5" }}>
                          {tx("● NEW · THU 12:30")}
                          <br />
                          {tx("booked via WhatsApp")}
                        </span>
                      </div>
                      {" "}
                      <div style={{ padding: "18px 18px 14px", display: "flex", flexDirection: "column", gap: "12px", minWidth: "0" }}>
                        {" "}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                          <span style={{ fontWeight: "600", fontSize: "15px" }}>
                            {tx("Viewings · this week")}
                          </span>
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#5B6780" }}>
                            {tx("7 BOOKED · 13 FREE")}
                          </span>
                        </div>
                        {" "}
                        <div style={{ flex: "1", display: "grid", gridTemplateColumns: "40px repeat(5, 1fr)", gridAutoRows: "1fr", gap: "6px" }}>
                          <span />
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#5B6780", textAlign: "center" }}>
                            {tx("MON")}
                          </span>
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#5B6780", textAlign: "center" }}>
                            {tx("TUE")}
                          </span>
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#5B6780", textAlign: "center" }}>
                            {tx("WED")}
                          </span>
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#5B6780", textAlign: "center" }}>
                            {tx("THU")}
                          </span>
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#5B6780", textAlign: "center" }}>
                            {tx("FRI")}
                          </span>
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#5B6780", alignSelf: "center" }}>
                            {"10:00"}
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                          <span style={{ borderRadius: "8px", padding: "6px 8px", background: "rgba(59,130,246,0.22)", border: "1px solid rgba(59,130,246,0.5)", color: "#CFE0FF", fontSize: "13px", lineHeight: "1.2" }}>
                            {tx("Viewing")}
                            <br />
                            <span style={{ color: "#7FA8F5" }}>
                              {tx("2-bed · Unit 22")}
                            </span>
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                          <span style={{ borderRadius: "8px", padding: "6px 8px", background: "rgba(59,130,246,0.22)", border: "1px solid rgba(59,130,246,0.5)", color: "#CFE0FF", fontSize: "13px", lineHeight: "1.2" }}>
                            {tx("Viewing")}
                            <br />
                            <span style={{ color: "#7FA8F5" }}>
                              {tx("2-bed · Unit 52")}
                            </span>
                          </span>
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#5B6780", alignSelf: "center" }}>
                            {"12:30"}
                          </span>
                          <span style={{ borderRadius: "8px", padding: "6px 8px", background: "rgba(59,130,246,0.22)", border: "1px solid rgba(59,130,246,0.5)", color: "#CFE0FF", fontSize: "13px", lineHeight: "1.2" }}>
                            {tx("Viewing")}
                            <br />
                            <span style={{ color: "#7FA8F5" }}>
                              {tx("2-bed · Unit 13")}
                            </span>
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                          <span style={{ borderRadius: "8px", padding: "6px 8px", background: "rgba(59,130,246,0.22)", border: "1px solid rgba(59,130,246,0.5)", color: "#CFE0FF", fontSize: "13px", lineHeight: "1.2" }}>
                            {tx("Viewing")}
                            <br />
                            <span style={{ color: "#7FA8F5" }}>
                              {tx("2-bed · Unit 43")}
                            </span>
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#5B6780", alignSelf: "center" }}>
                            {"16:00"}
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                          <span style={{ borderRadius: "8px", padding: "6px 8px", background: "rgba(59,130,246,0.22)", border: "1px solid rgba(59,130,246,0.5)", color: "#CFE0FF", fontSize: "13px", lineHeight: "1.2" }}>
                            {tx("Viewing")}
                            <br />
                            <span style={{ color: "#7FA8F5" }}>
                              {tx("2-bed · Unit 24")}
                            </span>
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                          <span style={{ borderRadius: "8px", padding: "6px 8px", background: "rgba(59,130,246,0.22)", border: "1px solid rgba(59,130,246,0.5)", color: "#CFE0FF", fontSize: "13px", lineHeight: "1.2" }}>
                            {tx("Viewing")}
                            <br />
                            <span style={{ color: "#7FA8F5" }}>
                              {tx("2-bed · Unit 44")}
                            </span>
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                          <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#5B6780", alignSelf: "center" }}>
                            {"18:00"}
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                          <span style={{ borderRadius: "8px", padding: "6px 8px", background: "rgba(59,130,246,0.22)", border: "1px solid rgba(59,130,246,0.5)", color: "#CFE0FF", fontSize: "13px", lineHeight: "1.2" }}>
                            {tx("Viewing")}
                            <br />
                            <span style={{ color: "#7FA8F5" }}>
                              {tx("2-bed · Unit 35")}
                            </span>
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                          <span style={{ borderRadius: "8px", border: "1px dashed #24304A", color: "#3B4763", fontSize: "10px", display: "grid", placeItems: "center" }}>
                            {tx("free")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="fwpill" style={{ position: "absolute", top: "16px", left: "16px", zIndex: "1", padding: "6px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.92)", color: "#0B0E15", fontFamily: "var(--font-sans)", fontSize: "13px", fontWeight: "500" }}>
                  {tx("Demo with a fictional business")}
                </span>
              </div>
            </div>
            {" "}
            <p className="fwtags" style={{ marginTop: "18px", fontFamily: "var(--font-sans)", fontSize: "15px", color: "#4A5162" }}>
              {tx("Enquiries • calendar • reminders")}
            </p>
            {" "}
            <h3 className="fwh" style={{ marginTop: "4px", fontFamily: "var(--font-display)", fontSize: "clamp(30px, 2.9vw, 48px)", lineHeight: "1.05", letterSpacing: "-0.035em", fontWeight: "500", color: "#0B0E15" }}>
              <button className="fwbtn" type="button" data-gopen="2" aria-label={tx("Booking system: open the case study")}>
                <span className="fwarr" aria-hidden="true">
                  {"→"}
                </span>
                <span>
                  {tx("Booking system")}
                </span>
              </button>
            </h3>
            {" "}
          </article>
          <article className="fwi" style={{ position: "relative" }}>
            {" "}
            <div className="fwk">
              <div className="fwm" style={{ position: "relative", borderRadius: "16px", overflow: "hidden", aspectRatio: "16 / 10.4", background: "#0A0E17" }}>
                <div style={{ position: "absolute", inset: "0", background: "#04060C", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "clamp(22px, 3vw, 40px)" }}>
                  {" "}
                  <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "radial-gradient(ellipse 70% 70% at 80% 20%, rgba(56,232,255,0.28), rgba(139,92,246,0.2) 50%, transparent 75%)" }} />
                  {" "}
                  <span style={{ position: "relative" }}>
                    <svg width="54" height="72" viewBox="-2 -2 104 136" aria-hidden="true" style={{ flex: "none" }}>
                      <polygon fill="#38E8FF" points="0,38 63.5,0 100,21 72.5,37 63,31.5 0,68" />
                      <polygon fill="#3B82F6" points="0.5,83 65,45.5 93.5,61.75 13,109 0.5,101.75" />
                      <polygon fill="#8B5CF6" points="15,110.5 41.75,95 49.25,99.5 71.75,86.25 100,103 50.5,131.75" />
                    </svg>
                  </span>
                  {" "}
                  <p className="ynext" style={{ position: "relative", fontFamily: "var(--font-display)", fontSize: "clamp(26px, 4.6vw, 80px)", lineHeight: "0.9", letterSpacing: "-0.045em", fontWeight: "600", color: "#F2F5FA" }}>
                    {tx("Your business,")}
                    <br />
                    {tx("next.")}
                  </p>
                </div>
              </div>
            </div>
            {" "}
            <p className="fwtags" style={{ marginTop: "18px", fontFamily: "var(--font-sans)", fontSize: "15px", color: "#4A5162" }}>
              {tx("Website • System • Automation")}
            </p>
            {" "}
            <h3 className="fwh" style={{ marginTop: "4px", fontFamily: "var(--font-display)", fontSize: "clamp(30px, 2.9vw, 48px)", lineHeight: "1.05", letterSpacing: "-0.035em", fontWeight: "500", color: "#0B0E15" }}>
              <a className="fwbtn" href="#contact">
                <span className="fwarr" aria-hidden="true">
                  {"→"}
                </span>
                <span>
                  {tx("Your business, next")}
                </span>
              </a>
            </h3>
            {" "}
          </article>
        </div>
        {" "}
        <div style={{ marginTop: "clamp(56px, 6vw, 90px)", display: "flex", justifyContent: "center" }}>
          <a className="mag pl" href="#contact" data-cursor="Book" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "58px", padding: "0 30px", borderRadius: "999px", background: "#0B0E15", color: "#F2F5FA", fontFamily: "var(--font-sans)", fontWeight: "600", fontSize: "17px", textDecoration: "none" }}>
            {tx("Start a project like these")}
          </a>
        </div>
        {" "}
      </div>
    </section>
  );
}
