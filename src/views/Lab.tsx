import type { Lang, T } from "@/lib/i18n";
import { LabExplorer } from "@/components/lab/LabExplorer";
import { CtaBlock, DarkSheet, Footer } from "@/components/SiteFooter";
import { Eyebrow, MaskedTitle, StatusTag, wrap, type Status } from "@/components/ui";

export const LAB_META: T<[string, string]> = {
  en: ["Lab", "Our own products, concepts and client work, each clearly labelled. No fake case studies."],
  el: ["Lab", "Δικά μας προϊόντα, ιδέες και έργα πελατών, το καθένα με καθαρή ετικέτα. Χωρίς ψεύτικα case studies."],
};

const TX: T<{
  eyebrow: string;
  h: [string, string];
  lead: string;
  honest: string;
  noFake: [string, string];
  every: string;
  labels: [Status, string][];
  cta: [string, string];
}> = {
  en: {
    eyebrow: "LAB · WORK AND EXPERIMENTS",
    h: ["The Lab.", "What we're building."],
    lead: "Our own products, concepts and client work, each clearly labelled. Client work appears here with permission. Pick a project to open its case file.",
    honest: "HONEST LABELS",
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
    eyebrow: "LAB · ΔΟΥΛΕΙΑ ΚΑΙ ΠΕΙΡΑΜΑΤΑ",
    h: ["Το Lab.", "Τι χτίζουμε."],
    lead: "Δικά μας προϊόντα, ιδέες και έργα πελατών, το καθένα με καθαρή ετικέτα. Τα έργα πελατών εμφανίζονται εδώ με την άδειά τους. Διαλέξτε ένα έργο για να ανοίξετε τον φάκελό του.",
    honest: "ΕΙΛΙΚΡΙΝΕΙΣ ΕΤΙΚΕΤΕΣ",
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
      <div data-nav="dark" className="relative z-0">
        <section aria-labelledby="page-h" className={`${wrap} flex flex-col gap-10 pt-[168px] pb-44`}>
          <div className="flex max-w-[980px] flex-col gap-7">
            <div className="el-rise"><Eyebrow>{tx.eyebrow}</Eyebrow></div>
            <MaskedTitle
              id="page-h"
              className="text-[clamp(64px,9vw,148px)] leading-[0.86] tracking-[-0.035em]"
              lines={[{ text: tx.h[0] }, { text: tx.h[1], muted: true }]}
            />
            <p className="el-rise m-0 max-w-[560px] text-[19px] leading-[30px] text-mute [animation-delay:280ms]">
              {tx.lead}
            </p>
          </div>
        </section>
      </div>

      <div data-nav="light" className="sheet relative z-[2] -mt-24 bg-canvas text-midnight">
        <LabExplorer lang={lang} />

        <section aria-labelledby="labels-h" className={`${wrap} flex flex-wrap gap-x-16 gap-y-10 pb-[clamp(96px,10vw,136px)]`}>
          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-5">
            <Eyebrow bar="bg-ink3" className="text-ink3">{tx.honest}</Eyebrow>
            <h2 id="labels-h" className="display m-0 text-[clamp(56px,6.4vw,96px)] leading-[0.9] text-midnight">
              {tx.noFake[0]}
              <br />
              <span className="text-ink3">{tx.noFake[1]}</span>
            </h2>
            <p className="m-0 max-w-[400px] text-base leading-[25px] font-medium text-ink2">
              {tx.every}
            </p>
          </div>
          <dl className="m-0 min-w-0 flex-[999_1_560px] rounded-[32px] bg-card px-[clamp(20px,3vw,36px)] py-2">
            {tx.labels.map(([s, d], i) => (
              <div
                key={s}
                className={`grid grid-cols-1 items-center gap-x-6 gap-y-3 py-[22px] sm:grid-cols-[170px_minmax(0,1fr)] ${
                  i < tx.labels.length - 1 ? "border-b border-canvas" : ""
                }`}
              >
                <dt className="justify-self-start"><StatusTag status={s} lang={lang} /></dt>
                <dd className="m-0 text-base leading-6 text-ink2">{d}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <DarkSheet>
        <CtaBlock lang={lang} line1={tx.cta[0]} line2={tx.cta[1]} />
        <Footer lang={lang} />
      </DarkSheet>
    </>
  );
}
