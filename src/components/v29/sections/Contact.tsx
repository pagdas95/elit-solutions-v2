"use client";

import { useState, type FormEvent } from "react";
import { EMAIL_RE, submitEnquiry } from "@/lib/enquiry";
import { track } from "@/lib/track";
import type { SectionProps } from "../types";

// Generated from the approved v29 prototype, then edited by hand.
export function Contact({ v, tx, flags }: SectionProps) {
  void v;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [bad, setBad] = useState<{ name?: boolean; contact?: boolean }>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const name = get("name");
    const contact = get("email");
    const errs = { name: !name, contact: !contact };
    setBad(errs);
    if (errs.name || errs.contact) return;
    setStatus("sending");
    try {
      await submitEnquiry({
        source: "home",
        lang: flags.lang,
        name,
        email: contact,
        company: get("company"),
        message: get("message"),
        needs: EMAIL_RE.test(contact) ? "" : "Reply by phone/WhatsApp",
        "bot-field": get("bot-field"),
      });
      setStatus("sent");
      track("enquiry_sent", { source: "home" });
    } catch {
      setStatus("error");
    }
  }

  const note =
    status === "sent"
      ? tx("Thanks. We reply within one working day.")
      : status === "error"
        ? tx("That didn’t send. Please try again, or message us on WhatsApp.")
        : bad.name || bad.contact
          ? tx("Please add your name and an email or phone number.")
          : tx("We only use your details to reply to you.");

  return (
    <section id="contact" aria-labelledby="contact-h" style={{ position: "relative", zIndex: "3", background: "#05070F", padding: "clamp(90px, 10vw, 150px) clamp(18px, 3vw, 40px)" }}>
      {" "}
      <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "clamp(40px, 6vw, 100px)" }}>
        {" "}
        <div className="rv9" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <h2 id="contact-h" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(52px, 7vw, 120px)", lineHeight: "0.9", letterSpacing: "-0.042em", fontWeight: "600", color: "#F2F5FA" }}>
            {tx("Tell us what you need.")}
          </h2>
          {" "}
          <p className="fade" style={{ fontSize: "19px", lineHeight: "1.6", color: "#AEB7C7", maxWidth: "460px" }}>
            {tx("Tell us a little about the business. We reply within one working day with a time for the 20-minute call.")}
          </p>
          {" "}
          <div className="fade" style={{ display: "flex", flexDirection: "column", marginTop: "10px" }}>
            {" "}
            <a href="https://wa.me/35796666087" data-cursor="Chat" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0", borderTop: "1px solid rgba(148,163,184,0.16)", color: "#F2F5FA", textDecoration: "none" }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 2.2vw, 34px)", letterSpacing: "-0.029em", fontWeight: "600" }}>
                {"+357 96 666087"}
              </span>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#34D399" }}>
                {tx("WhatsApp or call")}
              </span>
            </a>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0", borderTop: "1px solid rgba(148,163,184,0.16)" }}>
              <a className="tl" href={flags.emailHref} style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px, 2.2vw, 34px)", letterSpacing: "-0.029em", fontWeight: "600", color: "inherit", textDecoration: "none", overflowWrap: "anywhere" }}>
                {flags.email}
              </a>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#8E99AC" }}>
                {tx("Email")}
              </span>
            </div>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0", borderTop: "1px solid rgba(148,163,184,0.16)", borderBottom: "1px solid rgba(148,163,184,0.16)" }}>
              <span style={{ fontSize: "17px", color: "#F2F5FA" }}>
                {tx("[City], Cyprus · Mon–Fri 9:00–18:00")}
              </span>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: "500", fontSize: "15px", color: "#8E99AC" }}>
                {tx("Studio")}
              </span>
            </div>
          </div>
        </div>
        {" "}
        <form className="rv9 cform" noValidate onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "clamp(24px, 3vw, 40px)", borderRadius: "28px", background: "rgba(12,16,28,0.82)", border: "1px solid rgba(148,163,184,0.16)" }}>
          <input type="hidden" name="bot-field" />
          <div className="fade" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: "16px" }}>
            <label htmlFor="cf-name" style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", color: "#AEB7C7" }}>
              {tx("Your name")}
              <input id="cf-name" name="name" type="text" aria-invalid={bad.name || undefined} autoComplete="name" style={{ width: "100%", boxSizing: "border-box", padding: "16px 18px", borderRadius: "16px", border: "1px solid rgba(148,163,184,0.16)", background: "rgba(255,255,255,0.04)", color: "#F2F5FA", font: "inherit", fontSize: "17px" }} />
            </label>
            <label htmlFor="cf-biz" style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", color: "#AEB7C7" }}>
              {tx("Business")}
              <input id="cf-biz" name="company" type="text" autoComplete="organization" style={{ width: "100%", boxSizing: "border-box", padding: "16px 18px", borderRadius: "16px", border: "1px solid rgba(148,163,184,0.16)", background: "rgba(255,255,255,0.04)", color: "#F2F5FA", font: "inherit", fontSize: "17px" }} />
            </label>
            <label htmlFor="cf-contact" style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", color: "#AEB7C7" }}>
              {tx("Email or phone")}
              <input id="cf-contact" name="email" type="text" aria-invalid={bad.contact || undefined} autoComplete="email" style={{ width: "100%", boxSizing: "border-box", padding: "16px 18px", borderRadius: "16px", border: "1px solid rgba(148,163,184,0.16)", background: "rgba(255,255,255,0.04)", color: "#F2F5FA", font: "inherit", fontSize: "17px" }} />
            </label>
          </div>
          {" "}
          <label className="fade" htmlFor="cf-msg" style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", color: "#AEB7C7" }}>
            {tx("What’s slowing your business down?")}
            <textarea id="cf-msg" name="message" rows={5} style={{ width: "100%", boxSizing: "border-box", padding: "16px 18px", borderRadius: "16px", border: "1px solid rgba(148,163,184,0.16)", background: "rgba(255,255,255,0.04)", color: "#F2F5FA", font: "inherit", fontSize: "17px", resize: "vertical" }} />
          </label>
          {" "}
          <button className="fade mag pl bcy" type="submit" disabled={status === "sending" || status === "sent"} style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "56px", padding: "0 28px", borderRadius: "999px", border: "0", background: "#38E8FF", color: "#04060C", font: "inherit", fontWeight: "600", fontSize: "17px", cursor: "pointer" }}>
            {status === "sending" ? tx("Sending…") : status === "sent" ? tx("Sent") : tx("Send enquiry")}{" "}
            <svg className="arr" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          {" "}
          <p className="fade cfnote" role="status" style={{ fontSize: "15px", color: status === "sent" ? "#38E8FF" : status === "error" || bad.name || bad.contact ? "#FCA5A5" : "#AEB7C7" }}>
            {note}
          </p>
        </form>
        {" "}
      </div>
    </section>
  );
}
