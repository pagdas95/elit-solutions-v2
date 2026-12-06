import type { SectionProps } from "../types";
import { Words } from "../Words";

// Generated from the approved v29 prototype, then edited by hand.
export function Demo({ v, tx, flags }: SectionProps) {
  void v;
  void flags;
  return (
    <section id="demo" aria-labelledby="demo-h" style={{ position: "relative", zIndex: "2", padding: "clamp(100px, 12vw, 180px) clamp(18px, 3vw, 40px)", background: "linear-gradient(180deg, rgba(4,6,12,0) 0%, rgba(4,6,12,0.86) 18%, rgba(4,6,12,0.86) 100%)" }}>
      {" "}
      <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(40px, 6vw, 96px)", alignItems: "center" }}>
        {" "}
        <div className="rv9" style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#38E8FF" }}>
            {tx("Try a system we build")}
          </span>
          {" "}
          <h2 id="demo-h" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(46px, 6.4vw, 110px)", lineHeight: "0.9", letterSpacing: "-0.040em", fontWeight: "600", color: "#F2F5FA" }}>
            <Words text={tx("An enquiry at 22:40. Booked by 22:41.")} />
          </h2>
          {" "}
          <p className="fade" style={{ fontSize: "19px", lineHeight: "1.6", color: "#AEB7C7", maxWidth: "470px" }}>
            {tx("Your customer asks on WhatsApp. The system answers in their language, offers real free times and books it into your calendar. Pick a time on the phone to try it.")}
          </p>
          {" "}
          <div className="fade">
            <ol className="dsteps" aria-label={tx("Demo steps")} style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
              <li className={v.st0} style={{ fontSize: "17px", color: "#F2F5FA" }}>
                <span className="sdot" aria-hidden="true" />
                <span>
                  {v.stl0}
                </span>
              </li>
              <li className={v.st1} style={{ fontSize: "17px", color: "#F2F5FA" }}>
                <span className="sdot" aria-hidden="true" />
                <span>
                  {v.stl1}
                </span>
              </li>
              <li className={v.st2} style={{ fontSize: "17px", color: "#F2F5FA" }}>
                <span className="sdot" aria-hidden="true" />
                <span>
                  {v.stl2}
                </span>
              </li>
              <li className={v.st3} style={{ fontSize: "17px", color: "#F2F5FA" }}>
                <span className="sdot" aria-hidden="true" />
                <span>
                  {v.stl3}
                </span>
              </li>
            </ol>
          </div>
          {" "}
          <div className="fade">
            <div className="dctl" style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
              {" "}
              <button className="pl bd1" type="button" data-act="play" aria-pressed={v.playPressed as "true" | "false"} style={{ font: "inherit", fontSize: "13px", fontWeight: "500", padding: "10px 16px", borderRadius: "999px", border: "1px solid rgba(148,163,184,0.16)", background: "rgba(255,255,255,0.04)", color: "#F2F5FA", cursor: "pointer" }}>
                {v.playLabel}
              </button>
              {" "}
              <button className="pl bd1" type="button" data-act="replay" style={{ font: "inherit", fontSize: "13px", fontWeight: "500", padding: "10px 16px", borderRadius: "999px", border: "1px solid rgba(148,163,184,0.16)", background: "rgba(255,255,255,0.04)", color: "#F2F5FA", cursor: "pointer" }}>
                {v.replayLabel}
              </button>
              {" "}
              <button className="pl bd1" type="button" data-act="lang" aria-label={tx("Switch demo language")} style={{ font: "inherit", fontSize: "13px", fontWeight: "500", padding: "10px 16px", borderRadius: "999px", border: "1px solid rgba(148,163,184,0.16)", background: "rgba(255,255,255,0.04)", color: "#F2F5FA", cursor: "pointer" }}>
                {v.langLabel}
              </button>
              {" "}
            </div>
          </div>
          {" "}
          <div className="fade" aria-hidden="true" style={{ border: "1px solid rgba(148,163,184,0.16)", borderRadius: "16px", background: "rgba(4,6,12,0.7)", padding: "14px 16px" }}>
            <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "0.12em", color: "#AEB7C7" }}>
              {tx("SYSTEM LOG")}
            </span>
            <div style={{ marginTop: "8px" }}>
              <div className={`${v.m0} mono`} style={{ fontFamily: "var(--font-mono)", fontSize: "12.5px", padding: "7px 0", borderBottom: "1px dashed rgba(148,163,184,0.16)", color: "#AEB7C7" }}>
                {tx("[22:40:02] enquiry.received channel=whatsapp lang=auto")}
              </div>
              <div className={`${v.m1} mono`} style={{ fontFamily: "var(--font-mono)", fontSize: "12.5px", padding: "7px 0", borderBottom: "1px dashed rgba(148,163,184,0.16)", color: "#38E8FF" }}>
                {tx("[22:40:06] reply.sent latency=4s")}
              </div>
              <div className={`${v.m2} mono`} style={{ fontFamily: "var(--font-mono)", fontSize: "12.5px", padding: "7px 0", borderBottom: "1px dashed rgba(148,163,184,0.16)", color: "#AEB7C7" }}>
                {tx("[22:40:41] slots.offered thu=[10:00×, 12:30, 16:00]")}
              </div>
              <div className={`${v.m3} mono`} style={{ fontFamily: "var(--font-mono)", fontSize: "12.5px", padding: "7px 0", borderBottom: "1px dashed rgba(148,163,184,0.16)", color: "#34D399" }}>
                {tx("[22:41:10] booking.created calendar=sync reminder=24h")}
              </div>
            </div>
          </div>
          <p className="fade">
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#AEB7C7" }}>
              {tx("A demo with a fictional business, built the way we build for clients.")}
            </span>
          </p>
          {" "}
        </div>
        {" "}
        <div className="rv9 fade" style={{ display: "flex", justifyContent: "center", position: "relative" }}>
          <div aria-hidden="true" style={{ position: "absolute", width: "420px", height: "420px", top: "50%", left: "50%", transform: "translate(-50%, -50%)", background: "radial-gradient(closest-side, rgba(56,232,255,0.22), rgba(139,92,246,0.12) 55%, transparent 75%)", filter: "blur(10px)" }} />
          <div style={{ position: "relative" }}>
            <div className="phone" role="img" aria-label={v.phoneAria} style={{ width: "260px", height: "470px", borderRadius: "28px", background: "#060A14", border: "7px solid #1A2436", padding: "16px 14px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "10px", fontSize: "13px", lineHeight: "1.4", color: "#F4F7FB", overflow: "hidden", boxShadow: "0 40px 90px -40px rgba(0,0,0,0.8)" }}>
              {" "}
              <div style={{ display: "flex", alignItems: "center", gap: "9px", paddingBottom: "10px", borderBottom: "1px solid #1A2436" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "16px", background: "linear-gradient(135deg, #38E8FF, #8B5CF6)", flex: "none" }} />
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.25" }}>
                  <b style={{ fontSize: "13px", fontWeight: "600" }}>
                    {tx("Seaview Homes")}
                  </b>
                  <span style={{ fontSize: "13px", color: "#34D399" }}>
                    {tx("●")}{" "}{v.autoLabel}
                  </span>
                </span>
                <span style={{ marginLeft: "auto", fontSize: "9px", padding: "3px 6px", borderRadius: "8px", background: "rgba(255,255,255,0.1)" }}>
                  {tx("Demo")}
                </span>
              </div>
              {" "}
              <div className={v.m0} style={{ alignSelf: "flex-start", maxWidth: "86%", padding: "9px 11px", borderRadius: "16px 16px 16px 8px", background: "#1C2638" }}>
                {v.t0}
              </div>
              {" "}
              <div className={v.m1} style={{ alignSelf: "flex-end", maxWidth: "86%", padding: "9px 11px", borderRadius: "16px 16px 8px 16px", background: "#38E8FF", color: "#070B14", fontWeight: "500" }}>
                {v.t1}
              </div>
              {" "}
              <div className={v.m2} style={{ alignSelf: "flex-end", display: "flex", gap: "6px" }}>
                {" "}
                <button className={`${v.sA} bd1`} type="button" data-act="slot" data-v="10:00" style={{ font: "inherit", fontSize: "13px", padding: "7px 9px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.12)", background: "#141C2E", color: "inherit", cursor: "pointer" }}>
                  {"10:00"}
                </button>
                {" "}
                <button className={`${v.sB} bd1`} type="button" data-act="slot" data-v="12:30" style={{ font: "inherit", fontSize: "13px", padding: "7px 9px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.12)", background: "#141C2E", color: "inherit", cursor: "pointer" }}>
                  {"12:30"}
                </button>
                {" "}
                <button className={`${v.sC} bd1`} type="button" data-act="slot" data-v="16:00" style={{ font: "inherit", fontSize: "13px", padding: "7px 9px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.12)", background: "#141C2E", color: "inherit", cursor: "pointer" }}>
                  {"16:00"}
                </button>
                {" "}
              </div>
              {" "}
              <div className={v.m3} style={{ alignSelf: "center", marginTop: "auto", padding: "9px 13px", borderRadius: "999px", background: "rgba(52,211,153,0.14)", border: "1px solid rgba(52,211,153,0.5)", color: "#34D399", fontWeight: "600", textAlign: "center" }}>
                {v.t3}
              </div>
              {" "}
              <div className={v.m3} style={{ alignSelf: "center", fontSize: "13px", opacity: "0.75", textAlign: "center" }}>
                {v.t4}
              </div>
              {" "}
            </div>
          </div>
        </div>
        {" "}
      </div>
    </section>
  );
}
