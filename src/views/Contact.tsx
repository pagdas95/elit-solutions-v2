import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { FaqSection } from "@/components/FaqSection";
import { DarkSheet, Footer } from "@/components/SiteFooter";
import { Eyebrow, MaskedTitle, wrap } from "@/components/ui";
import { ContactChannels } from "@/components/ContactChannels";
import type { Faq } from "@/lib/site";
import type { Lang, T } from "@/lib/i18n";

export const CONTACT_META: T<[string, string]> = {
  en: ["Contact", "Tell us what's slowing you down. A few lines are enough; we reply within one business day."],
  el: ["Επικοινωνία", "Πείτε μας τι σας καθυστερεί. Λίγες γραμμές αρκούν· απαντάμε μέσα σε μία εργάσιμη μέρα."],
};

const TX: T<{
  eyebrow: string;
  h: [string, string];
  lead: string;
  nextH: [string, string];
  nextLead: string;
  next: [string, string, string][];
  faqH: [string, string];
  faq: Faq[];
}> = {
  en: {
    eyebrow: "CONTACT · REPLY WITHIN ONE BUSINESS DAY",
    h: ["Tell us what's", "slowing you down."],
    lead: "A few lines are enough. We'll reply with honest advice, even if the answer is that you don't need us yet.",
    nextH: ["What happens", "next."],
    nextLead: "No sales sequence and no newsletter you didn't ask for.",
    next: [
      ["01", "We reply.", "Within one business day, from a person, not a bot. Usually with a couple of questions."],
      ["02", "A short call.", "Thirty minutes about your business and what good looks like. No slides, no pressure."],
      ["03", "A written plan.", "Scope, timeline and a fixed quote. You decide, with nothing designed before you agree."],
    ],
    faqH: ["Before you", "write."],
    faq: [
      ["Do I need to know exactly what I want?", "No. Tell us what is slowing you down; working out what to build is part of the first call."],
      ["How much does it cost?", "We quote after the first call, once we understand the scope. You get a written, fixed quote before any work starts."],
      ["Do you work with businesses outside Cyprus?", "Yes. We work remotely in English or Greek, with calls at times that suit you."],
      ["What if I already have a website or system?", "We can improve, connect or look after what you have. Sometimes that is the better answer than starting again."],
    ],
  },
  el: {
    eyebrow: "ΕΠΙΚΟΙΝΩΝΙΑ · ΑΠΑΝΤΗΣΗ ΣΕ ΜΙΑ ΕΡΓΑΣΙΜΗ ΜΕΡΑ",
    h: ["Πείτε μας τι", "σας καθυστερεί."],
    lead: "Λίγες γραμμές αρκούν. Θα σας απαντήσουμε με ειλικρινή συμβουλή, ακόμα κι αν η απάντηση είναι ότι δεν μας χρειάζεστε ακόμα.",
    nextH: ["Τι γίνεται", "μετά."],
    nextLead: "Χωρίς διαδικασίες πωλήσεων και χωρίς newsletter που δεν ζητήσατε.",
    next: [
      ["01", "Απαντάμε.", "Μέσα σε μία εργάσιμη μέρα, από άνθρωπο, όχι από bot. Συνήθως με δυο-τρεις ερωτήσεις."],
      ["02", "Μια σύντομη κλήση.", "Τριάντα λεπτά για την επιχείρησή σας και για το πώς μοιάζει το καλό αποτέλεσμα. Χωρίς παρουσιάσεις, χωρίς πίεση."],
      ["03", "Ένα γραπτό πλάνο.", "Αντικείμενο, χρονοδιάγραμμα και σταθερή προσφορά. Εσείς αποφασίζετε, και τίποτα δεν σχεδιάζεται πριν συμφωνήσετε."],
    ],
    faqH: ["Πριν μας", "γράψετε."],
    faq: [
      ["Πρέπει να ξέρω ακριβώς τι θέλω;", "Όχι. Πείτε μας τι σας καθυστερεί· το τι θα φτιάξουμε το βρίσκουμε μαζί στην πρώτη κλήση."],
      ["Πόσο κοστίζει;", "Δίνουμε προσφορά μετά την πρώτη κλήση, όταν καταλάβουμε το αντικείμενο. Παίρνετε γραπτή, σταθερή προσφορά πριν ξεκινήσει οποιαδήποτε δουλειά."],
      ["Δουλεύετε με επιχειρήσεις εκτός Κύπρου;", "Ναι. Δουλεύουμε απομακρυσμένα, στα ελληνικά ή στα αγγλικά, με κλήσεις σε ώρες που σας βολεύουν."],
      ["Κι αν έχω ήδη ιστοσελίδα ή σύστημα;", "Μπορούμε να βελτιώσουμε, να συνδέσουμε ή να φροντίσουμε ό,τι ήδη έχετε. Μερικές φορές αυτή είναι καλύτερη λύση από το να ξεκινήσουμε από την αρχή."],
    ],
  },
};

export function ContactView({ lang }: { lang: Lang }) {
  const tx = TX[lang];
  return (
    <>
      <div data-nav="dark" className="relative z-0">
        <section aria-labelledby="page-h" className={`${wrap} flex flex-wrap items-start gap-14 pt-40 pb-44`}>
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-8">
            <div className="el-rise"><Eyebrow>{tx.eyebrow}</Eyebrow></div>
            <MaskedTitle
              id="page-h"
              className="text-[clamp(64px,7.6vw,124px)] leading-[0.86] tracking-[-0.035em]"
              lines={[{ text: tx.h[0] }, { text: tx.h[1], muted: true }]}
            />
            <p className="el-rise m-0 max-w-[460px] text-lg leading-[29px] text-mute [animation-delay:280ms]">
              {tx.lead}
            </p>
            <ContactChannels lang={lang} full className="el-rise [animation-delay:360ms]" />
          </div>
          <div
            id="enquiry"
            className="el-rise box-border min-w-0 flex-[1_1_460px] scroll-mt-24 rounded-[28px] border border-line bg-raised p-[clamp(24px,3vw,40px)]"
          >
            <EnquiryForm lang={lang} />
          </div>
        </section>
      </div>

      <div data-nav="light" className="sheet relative z-[2] -mt-24 bg-canvas text-midnight">
        <section aria-labelledby="next-h" className={`${wrap} flex flex-col gap-10 pt-[clamp(80px,9vw,120px)] pb-[clamp(64px,7vw,96px)]`}>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h2 id="next-h" className="display m-0 text-[clamp(56px,6.4vw,96px)] leading-[0.9] text-midnight">
              {tx.nextH[0]}
              <br />
              <span className="text-ink3">{tx.nextH[1]}</span>
            </h2>
            <p className="m-0 max-w-[380px] text-base leading-6 font-medium text-ink2">
              {tx.nextLead}
            </p>
          </div>
          <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {tx.next.map(([n, h, p]) => (
              <li key={n} className="box-border flex min-h-[260px] flex-col gap-[18px] rounded-[28px] bg-card p-7">
                <span className="mono text-xs tracking-[0.1em] text-ink3">{n}</span>
                <h3 className="display mt-auto mb-0 text-[clamp(44px,4vw,60px)] leading-[0.9] tracking-[-0.02em] text-midnight">{h}</h3>
                <p className="m-0 text-base leading-[25px] text-ink2">{p}</p>
              </li>
            ))}
          </ol>
        </section>
        <FaqSection lang={lang} line1={tx.faqH[0]} line2={tx.faqH[1]} items={tx.faq} />
        <div className="h-14" />
      </div>

      <DarkSheet>
        <Footer lang={lang} padTop />
      </DarkSheet>
    </>
  );
}
