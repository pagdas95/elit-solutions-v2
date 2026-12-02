import { site } from "@/lib/site";
import type { Lang, T } from "@/lib/i18n";

const TX: T<{ email: string; call: string; phone: string; cyprus: string; days: string; location: string }> = {
  en: { email: "EMAIL", call: "Call", phone: "PHONE", cyprus: "Cyprus", days: "MON–FRI", location: "LOCATION" },
  el: { email: "EMAIL", call: "Καλέστε στο", phone: "ΤΗΛΕΦΩΝΟ", cyprus: "Κύπρος", days: "ΔΕΥ–ΠΑΡ", location: "ΤΟΠΟΘΕΣΙΑ" },
};

const row =
  "el-row flex min-h-[60px] items-center justify-between gap-4 border-b border-line px-1 text-base text-ice";
const tag = "mono text-[11px] tracking-[0.1em] text-mute2";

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
        <span className={tag}>WHATSAPP</span>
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
