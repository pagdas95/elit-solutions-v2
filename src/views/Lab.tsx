import { lhref, type Lang, T } from "@/lib/i18n";
import { LabExplorer } from "@/components/lab/LabExplorer";
import { Footer } from "@/components/SiteFooter";
import { Sub29 } from "@/components/v29/Sub29";
import { StatusTag, type Status } from "@/components/ui";
import { PageHero } from "@/components/v29/PageHero";
import { WorkGrid } from "@/components/work/WorkGrid";

export const LAB_META: T<[string, string]> = {
  en: ["Work", "Client websites we built and still look after, then our own products and concepts, each clearly labelled."],
  el: ["Έργα", "Ιστοσελίδες πελατών που φτιάξαμε και ακόμα φροντίζουμε, και μετά δικά μας προϊόντα και ιδέες, το καθένα με καθαρή ετικέτα."],
};

const TX: T<{
  eyebrow: string;
  h: [string, string];
  lead: string;
  more: string;
  moreLead: string;
  honest: string;
  noFake: [string, string];
  every: string;
  labels: [Status, string][];
  cta: [string, string];
}> = {
  en: {
    eyebrow: "Work",
    h: ["Real work for", "real businesses."],
    lead: "Client websites we built and still look after, then our own products and concepts. Every project is clearly labelled, so you always know what you’re looking at.",
    more: "Products and concepts",
    moreLead: "What we’re building for ourselves, and design concepts that show how we think. Pick one to open its case file.",
    honest: "Honest labels",
    noFake: ["No fake", "case studies."],
    every: "Every project carries one of these labels, so you always know what you're looking at.",
    labels: [
      ["CONCEPT", "Our own design exploration. Not built for a client, never presented as one."],
      ["IN DEVELOPMENT", "Being built by us right now. Shown as it is, unfinished parts included."],
      ["PILOT", "Running with a small number of real users while we learn and improve it."],
      ["LIVE", "Released and in use. Results are shown only when they are real and measured."],
      ["CLIENT", "Work for a client, published with their permission."],
    ],
    cta: ["Have something like this", "in mind?"],
  },
  el: {
    eyebrow: "Έργα",
    h: ["Πραγματική δουλειά για", "πραγματικές επιχειρήσεις."],
    lead: "Ιστοσελίδες πελατών που φτιάξαμε και ακόμα φροντίζουμε, και μετά δικά μας προϊόντα και ιδέες. Κάθε έργο έχει καθαρή ετικέτα, ώστε να ξέρετε πάντα τι βλέπετε.",
    more: "Προϊόντα και ιδέες",
    moreLead: "Ό,τι χτίζουμε για εμάς και σχεδιαστικές ιδέες που δείχνουν πώς σκεφτόμαστε. Διαλέξτε ένα για να ανοίξετε τον φάκελό του.",
    honest: "Ειλικρινείς ετικέτες",
    noFake: ["Χωρίς ψεύτικα", "case studies."],
    every: "Κάθε έργο έχει μία από αυτές τις ετικέτες, ώστε να ξέρετε πάντα τι βλέπετε.",
    labels: [
      ["CONCEPT", "Δική μας σχεδιαστική ιδέα. Δεν φτιάχτηκε για πελάτη και δεν παρουσιάζεται ως τέτοια."],
      ["IN DEVELOPMENT", "Το χτίζουμε αυτή τη στιγμή. Το δείχνουμε όπως είναι, μαζί με ό,τι δεν έχει τελειώσει."],
      ["PILOT", "Λειτουργεί με λίγους πραγματικούς χρήστες, ενώ μαθαίνουμε και το βελτιώνουμε."],
      ["LIVE", "Κυκλοφορεί και χρησιμοποιείται. Αποτελέσματα δείχνουμε μόνο όταν είναι πραγματικά και μετρημένα."],
      ["CLIENT", "Δουλειά για πελάτη, δημοσιευμένη με την άδειά του."],
    ],
    cta: ["Έχετε κάτι τέτοιο", "στο μυαλό σας;"],
  },
};

export function LabView({ lang }: { lang: Lang }) {
  const tx = TX[lang];
  return (
    <>
      <Sub29 lang={lang} book={lhref(lang, "/contact")}>
      <PageHero label={tx.eyebrow} title={[tx.h[0], tx.h[1]]} lead={tx.lead} />

      <div data-nav="light" className="sheet29 rounded-b-[clamp(28px,4vw,56px)] px-[clamp(18px,3vw,40px)] pt-[clamp(70px,9vw,150px)]">
        <WorkGrid lang={lang} />

        <section aria-labelledby="more-h" className="mt-[clamp(110px,12vw,190px)] flex flex-wrap items-end justify-between gap-8">
          <h2 id="more-h" className="m-0 font-[family-name:var(--font-display)] text-[clamp(44px,5.6vw,96px)] leading-[0.95] font-semibold tracking-[-0.04em]">
            {tx.more}
          </h2>
          <p className="m-0 max-w-[420px] text-[17px] leading-[1.55] text-[#4A5162]">{tx.moreLead}</p>
        </section>
        <div className="-mx-[clamp(18px,3vw,40px)]">
          <LabExplorer lang={lang} />
        </div>

        <section aria-labelledby="labels-h" className="flex flex-wrap gap-x-16 gap-y-10 pb-[clamp(110px,10vw,160px)]">
          <div className="flex min-w-0 flex-[1_1_clamp(320px,32vw,600px)] flex-col gap-5">
            <p className="m-0 text-[15px] font-medium text-[#0B6F80]">{tx.honest}</p>
            <h2 id="labels-h" className="m-0 font-[family-name:var(--font-display)] text-[clamp(44px,4.8vw,88px)] leading-[0.95] font-semibold tracking-[-0.04em] text-midnight">
              {tx.noFake[0]} <span className="text-ink3">{tx.noFake[1]}</span>
            </h2>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.55] text-ink2">{tx.every}</p>
          </div>
          <dl className="m-0 min-w-0 flex-[999_1_560px] rounded-[28px] border border-[#D3D7E0] bg-white px-[clamp(20px,3vw,36px)] py-2">
            {tx.labels.map(([s, d], i) => (
              <div
                key={s}
                className={`grid grid-cols-1 items-center gap-x-6 gap-y-3 py-[22px] sm:grid-cols-[170px_minmax(0,1fr)] ${
                  i < tx.labels.length - 1 ? "border-b border-[#E3E6EC]" : ""
                }`}
              >
                <dt className="justify-self-start"><StatusTag status={s} lang={lang} /></dt>
                <dd className="m-0 text-base leading-6 text-ink2">{d}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      </Sub29>
      <Footer lang={lang} />
    </>
  );
}
