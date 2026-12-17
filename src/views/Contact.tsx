import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/SiteFooter";
import { PageHero } from "@/components/v29/PageHero";
import { Sub29 } from "@/components/v29/Sub29";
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
  formLabel: string;
  formH: string;
  nextH: [string, string];
  nextLead: string;
  next: [string, string, string][];
  faqH: [string, string];
  faq: Faq[];
}> = {
  en: {
    eyebrow: "Contact",
    h: ["Tell us what's", "slowing you down."],
    lead: "A few lines are enough. We'll reply with honest advice, even if the answer is that you don't need us yet.",
    formLabel: "Enquiry form and contact details",
    formH: "Write, call or message.",
    nextH: ["What happens", "next."],
    nextLead: "No sales sequence and no newsletter you didn't ask for.",
    next: [
      ["01", "We reply.", "Within one working day, from a person, not a bot. Usually with a couple of questions."],
      ["02", "A short call.", "Twenty minutes about your business and what good looks like. No slides, no pressure."],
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
    eyebrow: "Επικοινωνία",
    h: ["Πείτε μας τι", "σας καθυστερεί."],
    lead: "Λίγες γραμμές αρκούν. Θα σας απαντήσουμε με ειλικρινή συμβουλή, ακόμα κι αν η απάντηση είναι ότι δεν μας χρειάζεστε ακόμα.",
    formLabel: "Φόρμα επικοινωνίας και στοιχεία",
    formH: "Γράψτε, καλέστε ή στείλτε μήνυμα.",
    nextH: ["Τι γίνεται", "μετά."],
    nextLead: "Χωρίς διαδικασίες πωλήσεων και χωρίς newsletter που δεν ζητήσατε.",
    next: [
      ["01", "Απαντάμε.", "Μέσα σε μία εργάσιμη μέρα, από άνθρωπο, όχι από bot. Συνήθως με δυο-τρεις ερωτήσεις."],
      ["02", "Μια σύντομη κλήση.", "Είκοσι λεπτά για την επιχείρησή σας και για το πώς μοιάζει το καλό αποτέλεσμα. Χωρίς παρουσιάσεις, χωρίς πίεση."],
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
      <Sub29 lang={lang} book="#enquiry">
        <PageHero id="contact-page-h" label={tx.eyebrow} title={[tx.h[0], tx.h[1]]} lead={tx.lead} />

        <section
          data-nav="dark"
          aria-label={tx.formLabel}
          className="relative z-[2] flex flex-wrap items-start gap-x-14 gap-y-12 border-t border-[rgba(148,163,184,0.16)] mx-[clamp(18px,3vw,40px)] pt-[clamp(48px,6vw,88px)] pb-[clamp(90px,9vw,140px)]"
        >
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-8">
            <h2 className="m-0 font-[family-name:var(--font-display)] text-[clamp(40px,4.4vw,72px)] leading-[0.95] font-semibold tracking-[-0.042em] text-ice">
              {tx.formH}
            </h2>
            <ContactChannels lang={lang} full />
          </div>
          <div
            id="enquiry"
            className="glass29 box-border min-w-0 flex-[1_1_480px] scroll-mt-24 rounded-[28px] p-[clamp(24px,3vw,40px)]"
          >
            <EnquiryForm lang={lang} />
          </div>
        </section>

        <section aria-labelledby="next-h" data-nav="dark" className="relative z-[2] mx-[clamp(18px,3vw,40px)] flex flex-col gap-10 border-t border-[rgba(148,163,184,0.16)] pt-[clamp(48px,6vw,88px)] pb-[clamp(64px,7vw,96px)]">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h2 id="next-h" className="m-0 font-[family-name:var(--font-display)] text-[clamp(48px,5.6vw,96px)] leading-[0.95] font-semibold tracking-[-0.042em] text-ice">
              {tx.nextH[0]} <span className="text-[#AEB7C7]">{tx.nextH[1]}</span>
            </h2>
            <p className="m-0 max-w-[380px] text-[17px] leading-[1.55] text-[#AEB7C7]">{tx.nextLead}</p>
          </div>
          <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {tx.next.map(([n, h, p]) => (
              <li key={n} className="glass29 box-border flex min-h-[260px] flex-col gap-[18px] rounded-[28px] p-7">
                <span className="text-[15px] font-medium text-accent">{n}</span>
                <h3 className="mt-auto mb-0 font-[family-name:var(--font-display)] text-[clamp(36px,3.4vw,52px)] leading-[0.95] font-semibold tracking-[-0.04em] text-ice">{h}</h3>
                <p className="m-0 text-base leading-[25px] text-[#AEB7C7]">{p}</p>
              </li>
            ))}
          </ol>
        </section>
        <div data-nav="dark">
          <FaqSection lang={lang} line1={tx.faqH[0]} line2={tx.faqH[1]} items={tx.faq} />
        </div>
      </Sub29>
      <Footer lang={lang} />
    </>
  );
}
