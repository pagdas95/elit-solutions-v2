import type { SectionProps } from "../types";

// Case study sheets opened from the Featured work tiles.
export function Cases({ v, tx, flags }: SectionProps) {
  void v;
  void flags;
  return (
    <>
    <div className="gcase" data-i="0" role="dialog" aria-modal="true" aria-labelledby="gcase-h0" hidden style={{ position: "fixed", inset: "0", zIndex: "80", placeItems: "center", padding: "clamp(10px, 3vw, 40px)" }}>
      {" "}
      <div className="gback" data-gclose="1" style={{ position: "absolute", inset: "0", background: "rgba(4,6,12,0.62)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }} />
      {" "}
      <div className="gsheet" data-lenis-prevent="" style={{ position: "relative", width: "min(1180px, 100%)", maxHeight: "calc(100% - 20px)", overflow: "auto", overscrollBehavior: "contain", borderRadius: "28px", background: "#ECEEF3", color: "#0B0E15", boxShadow: "0 60px 140px -40px rgba(0,0,0,0.7)" }}>
        {" "}
        <div style={{ position: "sticky", top: "0", zIndex: "2", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 24px", background: "rgba(236,238,243,0.86)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderBottom: "1px solid #D3D7E0" }}>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#0B6F80" }}>
            {tx("Case study 1 of 3")}
          </span>
          <button className="bd1" type="button" data-gclose="1" aria-label={tx("Close case study")} style={{ width: "42px", height: "42px", borderRadius: "28px", border: "1px solid #D3D7E0", background: "#fff", color: "#0B0E15", fontSize: "19px", lineHeight: "1", cursor: "pointer" }}>
            {"×"}
          </button>
        </div>
        {" "}
        <div style={{ padding: "clamp(20px, 3vw, 40px)", display: "flex", flexDirection: "column", gap: "clamp(24px, 3vw, 40px)" }}>
          {" "}
          <h3 className="gcs" id="gcase-h0" style={{ "--d": "0", fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5vw, 80px)", letterSpacing: "-0.043em", fontWeight: "600", lineHeight: "0.9" } as React.CSSProperties}>
            {tx("Property developer, Larnaca")}
          </h3>
          {" "}
          <div className="gcs" style={{ "--d": "1", borderRadius: "28px", overflow: "hidden", background: "#0A0E17", padding: "clamp(14px, 2vw, 28px) clamp(14px, 2vw, 28px) 0", position: "relative" } as React.CSSProperties}>
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "radial-gradient(ellipse 75% 65% at 30% 0%, rgba(56,232,255,0.45), transparent 70%)" }} />
            <div style={{ position: "relative", borderRadius: "16px 16px 0 0", overflow: "hidden" }}>
              <div className="gfull" data-lenis-prevent="" tabIndex={0} aria-label={tx("Full homepage capture, scroll to see more")}>
                {/* eslint-disable-next-line @next/next/no-img-element -- full-length capture inside a scroll box */}
                <img src="/work/prop-full.jpg" alt={tx("Live homepage of a Larnaca property developer built by ElIT: Livadia Apartments, full homepage")} loading="lazy" />
              </div>
              <span className="gfullhint" aria-hidden="true">
                {tx("Scroll the page")}
              </span>
            </div>
          </div>
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "clamp(24px, 4vw, 64px)" }}>
            {" "}
            <div className="gcs" style={{ "--d": "2", display: "flex", flexDirection: "column", gap: "16px" } as React.CSSProperties}>
              <p style={{ fontSize: "19px", lineHeight: "1.6" }}>
                {tx("A bilingual home for new-build projects: every development, its units and what is still available — with enquiries landing straight in the inbox.")}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
                <div style={{ padding: "14px 16px", borderRadius: "16px", background: "#fff", border: "1px solid #D3D7E0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#555C69" }}>
                    {tx("Scope")}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "15px", lineHeight: "1.4" }}>
                    {tx("Website · project pages · unit availability")}
                  </div>
                </div>
                <div style={{ padding: "14px 16px", borderRadius: "16px", background: "#fff", border: "1px solid #D3D7E0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#555C69" }}>
                    {tx("Languages")}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "15px", lineHeight: "1.4" }}>
                    {tx("English · Greek")}
                  </div>
                </div>
                <div style={{ padding: "14px 16px", borderRadius: "16px", background: "#fff", border: "1px solid #D3D7E0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#555C69" }}>
                    {tx("Enquiries")}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "15px", lineHeight: "1.4" }}>
                    {tx("Forms → inbox, every page")}
                  </div>
                </div>
                <div style={{ padding: "14px 16px", borderRadius: "16px", background: "#fff", border: "1px solid #D3D7E0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#555C69" }}>
                    {tx("Care")}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "15px", lineHeight: "1.4" }}>
                    {tx("Ongoing — we still look after it")}
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <div className="gcs" style={{ "--d": "3" } as React.CSSProperties}>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#555C69" }}>
                {tx("What we did")}
              </span>
              <ol style={{ listStyle: "none", margin: "10px 0 0", padding: "0", borderBottom: "1px solid #D3D7E0" }}>
                <li className="gcs" style={{ "--d": "0", display: "grid", gridTemplateColumns: "44px 1fr", gap: "14px", padding: "16px 0", borderTop: "1px solid #D3D7E0" } as React.CSSProperties}>
                  <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#0B6F80" }}>
                    {"01"}
                  </span>
                  <span style={{ fontSize: "17px", lineHeight: "1.5" }}>
                    {tx("Mapped every project and unit type with the team")}
                  </span>
                </li>
                <li className="gcs" style={{ "--d": "1", display: "grid", gridTemplateColumns: "44px 1fr", gap: "14px", padding: "16px 0", borderTop: "1px solid #D3D7E0" } as React.CSSProperties}>
                  <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#0B6F80" }}>
                    {"02"}
                  </span>
                  <span style={{ fontSize: "17px", lineHeight: "1.5" }}>
                    {tx("Built bilingual project pages with live availability")}
                  </span>
                </li>
                <li className="gcs" style={{ "--d": "2", display: "grid", gridTemplateColumns: "44px 1fr", gap: "14px", padding: "16px 0", borderTop: "1px solid #D3D7E0" } as React.CSSProperties}>
                  <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#0B6F80" }}>
                    {"03"}
                  </span>
                  <span style={{ fontSize: "17px", lineHeight: "1.5" }}>
                    {tx("Put an enquiry route on every page, straight to the inbox")}
                  </span>
                </li>
                <li className="gcs" style={{ "--d": "3", display: "grid", gridTemplateColumns: "44px 1fr", gap: "14px", padding: "16px 0", borderTop: "1px solid #D3D7E0" } as React.CSSProperties}>
                  <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#0B6F80" }}>
                    {"04"}
                  </span>
                  <span style={{ fontSize: "17px", lineHeight: "1.5" }}>
                    {tx("Launched and kept it updated as units sell")}
                  </span>
                </li>
              </ol>
              {" "}
              <a className="pl" href="https://adhomeshelder.com/" data-gclose-nav="1" style={{ marginTop: "22px", display: "inline-flex", alignItems: "center", gap: "10px", padding: "14px 22px", borderRadius: "999px", background: "#0B0E15", color: "#fff", textDecoration: "none", fontWeight: "600" }}>
                {tx("Visit live site ↗")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="gcase" data-i="1" role="dialog" aria-modal="true" aria-labelledby="gcase-h1" hidden style={{ position: "fixed", inset: "0", zIndex: "80", placeItems: "center", padding: "clamp(10px, 3vw, 40px)" }}>
      {" "}
      <div className="gback" data-gclose="1" style={{ position: "absolute", inset: "0", background: "rgba(4,6,12,0.62)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }} />
      {" "}
      <div className="gsheet" data-lenis-prevent="" style={{ position: "relative", width: "min(1180px, 100%)", maxHeight: "calc(100% - 20px)", overflow: "auto", overscrollBehavior: "contain", borderRadius: "28px", background: "#ECEEF3", color: "#0B0E15", boxShadow: "0 60px 140px -40px rgba(0,0,0,0.7)" }}>
        {" "}
        <div style={{ position: "sticky", top: "0", zIndex: "2", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 24px", background: "rgba(236,238,243,0.86)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderBottom: "1px solid #D3D7E0" }}>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#0B6F80" }}>
            {tx("Case study 2 of 3")}
          </span>
          <button className="bd1" type="button" data-gclose="1" aria-label={tx("Close case study")} style={{ width: "42px", height: "42px", borderRadius: "28px", border: "1px solid #D3D7E0", background: "#fff", color: "#0B0E15", fontSize: "19px", lineHeight: "1", cursor: "pointer" }}>
            {"×"}
          </button>
        </div>
        {" "}
        <div style={{ padding: "clamp(20px, 3vw, 40px)", display: "flex", flexDirection: "column", gap: "clamp(24px, 3vw, 40px)" }}>
          {" "}
          <h3 className="gcs" id="gcase-h1" style={{ "--d": "0", fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5vw, 80px)", letterSpacing: "-0.043em", fontWeight: "600", lineHeight: "0.9" } as React.CSSProperties}>
            {tx("Family dairy, Limassol")}
          </h3>
          {" "}
          <div className="gcs" style={{ "--d": "1", borderRadius: "28px", overflow: "hidden", background: "#0A0E17", padding: "clamp(14px, 2vw, 28px) clamp(14px, 2vw, 28px) 0", position: "relative" } as React.CSSProperties}>
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "radial-gradient(ellipse 75% 65% at 30% 0%, rgba(139,92,246,0.45), transparent 70%)" }} />
            <div style={{ position: "relative", borderRadius: "16px 16px 0 0", overflow: "hidden" }}>
              <div className="gfull" data-lenis-prevent="" tabIndex={0} aria-label={tx("Full homepage capture, scroll to see more")}>
                {/* eslint-disable-next-line @next/next/no-img-element -- full-length capture inside a scroll box */}
                <img src="/work/dairy-full.jpg" alt={tx("Live homepage of a Limassol family dairy built by ElIT: PDO halloumi, full homepage")} loading="lazy" />
              </div>
              <span className="gfullhint" aria-hidden="true">
                {tx("Scroll the page")}
              </span>
            </div>
          </div>
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "clamp(24px, 4vw, 64px)" }}>
            {" "}
            <div className="gcs" style={{ "--d": "2", display: "flex", flexDirection: "column", gap: "16px" } as React.CSSProperties}>
              <p style={{ fontSize: "19px", lineHeight: "1.6" }}>
                {tx("A family producer of PDO halloumi, presented to shoppers and trade buyers alike — catalogue, product pages and a clear route to wholesale enquiries.")}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
                <div style={{ padding: "14px 16px", borderRadius: "16px", background: "#fff", border: "1px solid #D3D7E0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#555C69" }}>
                    {tx("Scope")}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "15px", lineHeight: "1.4" }}>
                    {tx("Website · catalogue · product pages")}
                  </div>
                </div>
                <div style={{ padding: "14px 16px", borderRadius: "16px", background: "#fff", border: "1px solid #D3D7E0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#555C69" }}>
                    {tx("Languages")}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "15px", lineHeight: "1.4" }}>
                    {tx("English · Greek")}
                  </div>
                </div>
                <div style={{ padding: "14px 16px", borderRadius: "16px", background: "#fff", border: "1px solid #D3D7E0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#555C69" }}>
                    {tx("Enquiries")}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "15px", lineHeight: "1.4" }}>
                    {tx("Trade & wholesale requests")}
                  </div>
                </div>
                <div style={{ padding: "14px 16px", borderRadius: "16px", background: "#fff", border: "1px solid #D3D7E0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#555C69" }}>
                    {tx("Care")}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "15px", lineHeight: "1.4" }}>
                    {tx("Ongoing — we still look after it")}
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <div className="gcs" style={{ "--d": "3" } as React.CSSProperties}>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#555C69" }}>
                {tx("What we did")}
              </span>
              <ol style={{ listStyle: "none", margin: "10px 0 0", padding: "0", borderBottom: "1px solid #D3D7E0" }}>
                <li className="gcs" style={{ "--d": "0", display: "grid", gridTemplateColumns: "44px 1fr", gap: "14px", padding: "16px 0", borderTop: "1px solid #D3D7E0" } as React.CSSProperties}>
                  <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#0B6F80" }}>
                    {"01"}
                  </span>
                  <span style={{ fontSize: "17px", lineHeight: "1.5" }}>
                    {tx("Photographed the range and wrote the product story")}
                  </span>
                </li>
                <li className="gcs" style={{ "--d": "1", display: "grid", gridTemplateColumns: "44px 1fr", gap: "14px", padding: "16px 0", borderTop: "1px solid #D3D7E0" } as React.CSSProperties}>
                  <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#0B6F80" }}>
                    {"02"}
                  </span>
                  <span style={{ fontSize: "17px", lineHeight: "1.5" }}>
                    {tx("Built a bilingual catalogue with product pages")}
                  </span>
                </li>
                <li className="gcs" style={{ "--d": "2", display: "grid", gridTemplateColumns: "44px 1fr", gap: "14px", padding: "16px 0", borderTop: "1px solid #D3D7E0" } as React.CSSProperties}>
                  <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#0B6F80" }}>
                    {"03"}
                  </span>
                  <span style={{ fontSize: "17px", lineHeight: "1.5" }}>
                    {tx("Added a trade route for wholesale buyers")}
                  </span>
                </li>
                <li className="gcs" style={{ "--d": "3", display: "grid", gridTemplateColumns: "44px 1fr", gap: "14px", padding: "16px 0", borderTop: "1px solid #D3D7E0" } as React.CSSProperties}>
                  <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#0B6F80" }}>
                    {"04"}
                  </span>
                  <span style={{ fontSize: "17px", lineHeight: "1.5" }}>
                    {tx("Launched and look after it month to month")}
                  </span>
                </li>
              </ol>
              {" "}
              <a className="pl" href="https://gandikesesltd.com.cy/" data-gclose-nav="1" style={{ marginTop: "22px", display: "inline-flex", alignItems: "center", gap: "10px", padding: "14px 22px", borderRadius: "999px", background: "#0B0E15", color: "#fff", textDecoration: "none", fontWeight: "600" }}>
                {tx("Visit live site ↗")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="gcase" data-i="2" role="dialog" aria-modal="true" aria-labelledby="gcase-h2" hidden style={{ position: "fixed", inset: "0", zIndex: "80", placeItems: "center", padding: "clamp(10px, 3vw, 40px)" }}>
      {" "}
      <div className="gback" data-gclose="1" style={{ position: "absolute", inset: "0", background: "rgba(4,6,12,0.62)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }} />
      {" "}
      <div className="gsheet" data-lenis-prevent="" style={{ position: "relative", width: "min(1180px, 100%)", maxHeight: "calc(100% - 20px)", overflow: "auto", overscrollBehavior: "contain", borderRadius: "28px", background: "#ECEEF3", color: "#0B0E15", boxShadow: "0 60px 140px -40px rgba(0,0,0,0.7)" }}>
        {" "}
        <div style={{ position: "sticky", top: "0", zIndex: "2", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 24px", background: "rgba(236,238,243,0.86)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderBottom: "1px solid #D3D7E0" }}>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#0B6F80" }}>
            {tx("Demo concept")}
          </span>
          <button className="bd1" type="button" data-gclose="1" aria-label={tx("Close case study")} style={{ width: "42px", height: "42px", borderRadius: "28px", border: "1px solid #D3D7E0", background: "#fff", color: "#0B0E15", fontSize: "19px", lineHeight: "1", cursor: "pointer" }}>
            {"×"}
          </button>
        </div>
        {" "}
        <div style={{ padding: "clamp(20px, 3vw, 40px)", display: "flex", flexDirection: "column", gap: "clamp(24px, 3vw, 40px)" }}>
          {" "}
          <h3 className="gcs" id="gcase-h2" style={{ "--d": "0", fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5vw, 80px)", letterSpacing: "-0.043em", fontWeight: "600", lineHeight: "0.9" } as React.CSSProperties}>
            {tx("Booking system — demo concept")}
          </h3>
          {" "}
          <div className="gcs" style={{ "--d": "1", borderRadius: "28px", overflow: "hidden", background: "#0A0E17", padding: "clamp(14px, 2vw, 28px) clamp(14px, 2vw, 28px) 0", position: "relative" } as React.CSSProperties}>
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "radial-gradient(ellipse 75% 65% at 30% 0%, rgba(59,130,246,0.45), transparent 70%)" }} />
            <div style={{ position: "relative", borderRadius: "16px 16px 0 0", overflow: "hidden" }}>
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
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "clamp(24px, 4vw, 64px)" }}>
            {" "}
            <div className="gcs" style={{ "--d": "2", display: "flex", flexDirection: "column", gap: "16px" } as React.CSSProperties}>
              <p style={{ fontSize: "19px", lineHeight: "1.6" }}>
                {tx("What the system behind a website looks like: enquiries, viewing slots and reminders in one place. A fictional business, built to show the idea.")}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
                <div style={{ padding: "14px 16px", borderRadius: "16px", background: "#fff", border: "1px solid #D3D7E0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#555C69" }}>
                    {tx("Scope")}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "15px", lineHeight: "1.4" }}>
                    {tx("Enquiries · calendar · reminders")}
                  </div>
                </div>
                <div style={{ padding: "14px 16px", borderRadius: "16px", background: "#fff", border: "1px solid #D3D7E0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#555C69" }}>
                    {tx("Channels")}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "15px", lineHeight: "1.4" }}>
                    {tx("WhatsApp · website · email")}
                  </div>
                </div>
                <div style={{ padding: "14px 16px", borderRadius: "16px", background: "#fff", border: "1px solid #D3D7E0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#555C69" }}>
                    {tx("Status")}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "15px", lineHeight: "1.4" }}>
                    {tx("Demo with a fictional business")}
                  </div>
                </div>
                <div style={{ padding: "14px 16px", borderRadius: "16px", background: "#fff", border: "1px solid #D3D7E0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "13px", color: "#555C69" }}>
                    {tx("Try it")}
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "15px", lineHeight: "1.4" }}>
                    {tx("Live demo further up the page")}
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <div className="gcs" style={{ "--d": "3" } as React.CSSProperties}>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#555C69" }}>
                {tx("What we did")}
              </span>
              <ol style={{ listStyle: "none", margin: "10px 0 0", padding: "0", borderBottom: "1px solid #D3D7E0" }}>
                <li className="gcs" style={{ "--d": "0", display: "grid", gridTemplateColumns: "44px 1fr", gap: "14px", padding: "16px 0", borderTop: "1px solid #D3D7E0" } as React.CSSProperties}>
                  <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#0B6F80" }}>
                    {"01"}
                  </span>
                  <span style={{ fontSize: "17px", lineHeight: "1.5" }}>
                    {tx("A customer asks on WhatsApp or the website")}
                  </span>
                </li>
                <li className="gcs" style={{ "--d": "1", display: "grid", gridTemplateColumns: "44px 1fr", gap: "14px", padding: "16px 0", borderTop: "1px solid #D3D7E0" } as React.CSSProperties}>
                  <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#0B6F80" }}>
                    {"02"}
                  </span>
                  <span style={{ fontSize: "17px", lineHeight: "1.5" }}>
                    {tx("The system answers in their language within seconds")}
                  </span>
                </li>
                <li className="gcs" style={{ "--d": "2", display: "grid", gridTemplateColumns: "44px 1fr", gap: "14px", padding: "16px 0", borderTop: "1px solid #D3D7E0" } as React.CSSProperties}>
                  <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#0B6F80" }}>
                    {"03"}
                  </span>
                  <span style={{ fontSize: "17px", lineHeight: "1.5" }}>
                    {tx("It offers real free slots from your calendar")}
                  </span>
                </li>
                <li className="gcs" style={{ "--d": "3", display: "grid", gridTemplateColumns: "44px 1fr", gap: "14px", padding: "16px 0", borderTop: "1px solid #D3D7E0" } as React.CSSProperties}>
                  <span className="mono" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#0B6F80" }}>
                    {"04"}
                  </span>
                  <span style={{ fontSize: "17px", lineHeight: "1.5" }}>
                    {tx("It books the slot and sends a reminder the day before")}
                  </span>
                </li>
              </ol>
              {" "}
              <a className="pl" href="#demo" data-gclose-nav="1" style={{ marginTop: "22px", display: "inline-flex", alignItems: "center", gap: "10px", padding: "14px 22px", borderRadius: "999px", background: "#0B0E15", color: "#fff", textDecoration: "none", fontWeight: "600" }}>
                {tx("Try the live demo ↑")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
