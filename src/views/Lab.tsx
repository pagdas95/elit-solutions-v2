import { lhref, type Lang, T } from "@/lib/i18n";
import { LabExplorer } from "@/components/lab/LabExplorer";
import { Footer } from "@/components/SiteFooter";
import { Sub29 } from "@/components/v29/Sub29";
import { PageHero } from "@/components/v29/PageHero";
import { WorkGrid } from "@/components/work/WorkGrid";

export const LAB_META: T<[string, string]> = {
  en: ["Work", "Client websites we built and still look after, and the products we are building ourselves."],
  el: ["Έργα", "Ιστοσελίδες πελατών που φτιάξαμε και ακόμα φροντίζουμε, και τα προϊόντα που χτίζουμε εμείς."],
};

const TX: T<{
  eyebrow: string;
  h: [string, string];
  lead: string;
  more: string;
  moreLead: string;
  cta: [string, string];
}> = {
  en: {
    eyebrow: "Work",
    h: ["Real work for", "real businesses."],
    lead: "Client websites we built and still look after, then the products we’re building ourselves, shown as they are.",
    more: "What we’re building",
    moreLead: "Our own booking and AI products, in development. Shown as they are, unfinished parts included. Open one to see where it stands.",
    cta: ["Have something like this", "in mind?"],
  },
  el: {
    eyebrow: "Έργα",
    h: ["Πραγματική δουλειά για", "πραγματικές επιχειρήσεις."],
    lead: "Ιστοσελίδες πελατών που φτιάξαμε και ακόμα φροντίζουμε, και μετά τα προϊόντα που χτίζουμε εμείς, όπως ακριβώς είναι.",
    more: "Τι χτίζουμε",
    moreLead: "Τα δικά μας προϊόντα κρατήσεων και AI, σε ανάπτυξη. Τα δείχνουμε όπως είναι, μαζί με ό,τι δεν έχει τελειώσει. Ανοίξτε ένα για να δείτε πού βρίσκεται.",
    cta: ["Έχετε κάτι τέτοιο", "στο μυαλό σας;"],
  },
};

export function LabView({ lang }: { lang: Lang }) {
  const tx = TX[lang];
  return (
    <>
      <Sub29 lang={lang} book={lhref(lang, "/contact")}>
      <PageHero id="work-page-h" label={tx.eyebrow} title={[tx.h[0], tx.h[1]]} lead={tx.lead} />

      <div data-nav="light" className="sheet29 rounded-b-[clamp(28px,4vw,56px)] px-[clamp(18px,3vw,40px)] pt-[clamp(70px,9vw,150px)]">
        <WorkGrid lang={lang} />

        <section aria-labelledby="more-h" className="mt-[clamp(110px,12vw,190px)] flex flex-wrap items-end justify-between gap-8">
          <h2 id="more-h" className="m-0 font-[family-name:var(--font-display)] text-[clamp(44px,5.6vw,96px)] leading-[0.95] font-semibold tracking-[-0.04em]">
            {tx.more}
          </h2>
          <p className="m-0 max-w-[420px] text-[17px] leading-[1.55] text-[#4A5162]">{tx.moreLead}</p>
        </section>
        <LabExplorer lang={lang} />

      </div>

      </Sub29>
      <Footer lang={lang} />
    </>
  );
}
