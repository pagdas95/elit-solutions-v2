import { site } from "@/lib/site";
import type { Lang, T } from "@/lib/i18n";

const TX: T<{ email: string; call: string; phone: string; cyprus: string; days: string; location: string }> = {
  en: { email: "Email", call: "Call", phone: "Phone", cyprus: "Cyprus", days: "Mon–Fri", location: "Studio" },
  el: { email: "Email", call: "Καλέστε στο", phone: "Τηλέφωνο", cyprus: "Κύπρος", days: "Δευ–Παρ", location: "Γραφείο" },
};

const row =
  "el-row flex min-h-[64px] items-center justify-between gap-4 border-b border-[rgba(148,163,184,0.16)] px-1 font-[family-name:var(--font-display)] text-[clamp(18px,1.6vw,22px)] font-semibold tracking-[-0.02em] text-ice no-underline";
const tag = "flex-none text-[13px] font-medium text-[#AEB7C7]";

/** Email, WhatsApp, phone and location rows. One source: src/lib/site.ts. */
export function ContactChannels({
  lang,
  full = false,
  className = "",
}: {
  lang: Lang;
  full?: boolean;
  className?: string;
}) {
  const c = site.contact;
  const tx = TX[lang];
  const place = [tx.cyprus, c.city].filter(Boolean).join(" · ");
  return (
    <div className={`flex max-w-[520px] flex-col border-t border-line ${className}`}>
      <a href={c.emailHref} className={row}>
        <span className="min-w-0 break-all">{c.email}</span>
        <span className={tag}>{tx.email}</span>
      </a>
      <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className={row}>
        <span>{c.phone}</span>
        <span className={tag}>WhatsApp</span>
      </a>
      {full && (
        <a href={c.phoneHref} className={row}>
          <span>
            {tx.call} {c.phone}
          </span>
          <span className={tag}>{tx.phone}</span>
        </a>
      )}
      <p className={`${row} m-0`}>
        <span>{place}</span>
        <span className={tag}>{c.hours ? `${tx.days} · ${c.hours}` : tx.location}</span>
      </p>
    </div>
  );
}
