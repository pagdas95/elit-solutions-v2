"use client";

import { useState, type FormEvent } from "react";
import { EMAIL_RE, submitEnquiry } from "@/lib/enquiry";
import { track } from "@/lib/track";
import type { Lang, T } from "@/lib/i18n";

const TX: T<Record<string, string>> = {
  en: {
    thanks: "Thanks",
    there: "there",
    touch: "We'll be in touch.",
    hear: "You'll hear from a person within one business day.",
    form: "Project enquiry",
    empty: "Leave this empty:",
    name: "Name",
    namePh: "Your name",
    nameErr: "Please add your name.",
    email: "Email",
    emailPh: "you@company.com",
    emailErr: "Please add an email we can reply to.",
    need: "What do you need?",
    needPh: "A new website, online booking, automating a task…",
    sending: "Sending…",
    send: "Send message →",
    error: "Something went wrong sending your message. Please try again, or email us directly.",
  },
  el: {
    thanks: "Ευχαριστούμε",
    there: "",
    touch: "Θα επικοινωνήσουμε σύντομα.",
    hear: "Θα λάβετε απάντηση από άνθρωπο μέσα σε μία εργάσιμη μέρα.",
    form: "Αίτημα για έργο",
    empty: "Αφήστε το κενό:",
    name: "Όνομα",
    namePh: "Το όνομά σας",
    nameErr: "Παρακαλούμε γράψτε το όνομά σας.",
    email: "Email",
    emailPh: "eseis@etaireia.com",
    emailErr: "Παρακαλούμε γράψτε ένα email για να σας απαντήσουμε.",
    need: "Τι χρειάζεστε;",
    needPh: "Νέα ιστοσελίδα, online κρατήσεις, αυτοματοποίηση μιας εργασίας…",
    sending: "Αποστολή…",
    send: "Αποστολή μηνύματος →",
    error: "Κάτι πήγε στραβά με την αποστολή. Δοκιμάστε ξανά ή στείλτε μας email απευθείας.",
  },
};

const field =
  "box-border min-h-[50px] w-full rounded-lg border bg-midnight px-4 text-[15px] text-ice transition-colors duration-200 placeholder:text-mute3";

/** The short form at the bottom of Home. The full form lives on /contact. */
export function HomeEnquiryForm({ lang }: { lang: Lang }) {
  const tx = TX[lang];
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errs, setErrs] = useState<{ name?: boolean; email?: boolean }>({});
  const [first, setFirst] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const bad = { name: !name, email: !EMAIL_RE.test(email) };
    setErrs(bad);
    if (bad.name || bad.email) return;
    setState("sending");
    try {
      await submitEnquiry({
        source: "home",
        lang,
        name,
        email,
        message: String(fd.get("message") ?? ""),
        "bot-field": String(fd.get("bot-field") ?? ""),
      });
      track("Enquiry sent", { source: "home", lang });
      setFirst(name.split(" ")[0]);
      setState("sent");
    } catch {
      setState("error");
    }
  }

  const box =
    "box-border flex min-w-0 flex-[1_1_400px] flex-col gap-4 rounded-3xl border border-line bg-raised p-[clamp(24px,3vw,36px)]";

  if (state === "sent")
    return (
      <div role="status" className={`${box} el-fade justify-center`}>
        <p className="display m-0 text-[clamp(44px,4.5vw,64px)] leading-[0.9]">
          {[tx.thanks, first || tx.there].filter(Boolean).join(", ")}.
          <br />
          <span className="text-mute2">{tx.touch}</span>
        </p>
        <p className="m-0 text-base leading-[26px] text-mute">
          {tx.hear}
        </p>
      </div>
    );

  return (
    <form aria-label={tx.form} noValidate onSubmit={onSubmit} className={box}>
      <p className="hidden">
        <label>
          {tx.empty} <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="flex flex-col gap-2">
        <label htmlFor="h-name" className="text-sm font-medium">{tx.name}</label>
        <input
          id="h-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder={tx.namePh}
          aria-invalid={errs.name || undefined}
          aria-describedby={errs.name ? "h-name-err" : undefined}
          className={`${field} ${errs.name ? "border-error" : "border-line2"}`}
        />
        {errs.name && <p id="h-name-err" role="alert" className="m-0 text-[13px] text-error">{tx.nameErr}</p>}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="h-email" className="text-sm font-medium">{tx.email}</label>
        <input
          id="h-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={tx.emailPh}
          aria-invalid={errs.email || undefined}
          aria-describedby={errs.email ? "h-email-err" : undefined}
          className={`${field} ${errs.email ? "border-error" : "border-line2"}`}
        />
        {errs.email && (
          <p id="h-email-err" role="alert" className="m-0 text-[13px] text-error">
            {tx.emailErr}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="h-need" className="text-sm font-medium">{tx.need}</label>
        <textarea
          id="h-need"
          name="message"
          rows={4}
          placeholder={tx.needPh}
          className={`${field} resize-y border-line2 py-3.5`}
        />
      </div>
      <button
        type="submit"
        disabled={state === "sending"}
        className="el-btn min-h-[54px] cursor-pointer rounded-lg border-0 bg-accent text-base font-semibold text-midnight disabled:cursor-wait disabled:opacity-70"
      >
        {state === "sending" ? tx.sending : tx.send}
      </button>
      {state === "error" && (
        <p role="alert" className="m-0 text-[13px] leading-5 text-error">
          {tx.error}
        </p>
      )}
    </form>
  );
}
