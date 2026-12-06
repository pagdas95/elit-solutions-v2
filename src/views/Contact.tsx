import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { FaqSection } from "@/components/FaqSection";
import { DarkSheet, Footer } from "@/components/SiteFooter";
import { wrap } from "@/components/ui";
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
    eyebrow: "Contact · we reply within one working day",
    h: ["Tell us what's", "slowing you down."],
    lead: "A few lines are enough. We'll reply with honest advice, even if the answer is that you don't need us yet.",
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
    eyebrow: "Επικοινωνία · απαντάμε μέσα σε μία εργάσιμη μέρα",
    h: ["Πείτε μας τι", "σας καθυστερεί."],
    lead: "Λίγες γραμμές αρκούν. Θα σας απαντήσουμε με ειλικρινή συμβουλή, ακόμα κι αν η απάντηση είναι ότι δεν μας χρειάζεστε ακόμα.",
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
  let i = 0;
  const words = (t: string) =>
    t.split(" ").map((w, k) => (
      <span key={k}>
        {k > 0 && " "}
        <span className="w">
          <span className="wi ph-wi" style={{ ["--i" as string]: String(i++) }}>
            {w}
          </span>
        </span>
      </span>
    ));
  return (
    <>
      <section
        data-nav="dark"
        aria-labelledby="page-h"
        className="ph29 relative z-[2] flex flex-wrap items-start gap-x-14 gap-y-12 px-[clamp(18px,3vw,40px)] pt-[clamp(130px,14vw,180px)] pb-[clamp(110px,11vw,170px)]"
      >
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-8">
          <p className="ph-rise m-0 text-[15px] font-medium text-accent">{tx.eyebrow}</p>
          <h1
            id="page-h"
            className="m-0 font-[family-name:var(--font-display)] text-[clamp(50px,6.6vw,120px)] leading-[0.95] font-bold tracking-[-0.045em] text-ice [text-wrap:balance]"
          >
            {words(tx.h[0])} <span className="text-[#AEB7C7]">{words(tx.h[1])}</span>
          </h1>
          <p className="ph-rise m-0 max-w-[460px] text-[clamp(17px,1.35vw,20px)] leading-[1.55] text-[#C7CFDB] [animation-delay:380ms]">
            {tx.lead}
          </p>
          <ContactChannels lang={lang} full className="ph-rise [animation-delay:460ms]" />
        </div>
        <div
          id="enquiry"
          className="ph-rise box-border min-w-0 flex-[1_1_460px] scroll-mt-24 rounded-[28px] border border-[rgba(148,163,184,0.16)] bg-[rgba(10,14,24,0.6)] p-[clamp(24px,3vw,40px)] backdrop-blur-[14px] [animation-delay:300ms]"
        >
          <EnquiryForm lang={lang} />
        </div>
      </section>

      <div data-nav="light" className="sheet29 -mt-14">
        <section aria-labelledby="next-h" className={`${wrap} flex flex-col gap-10 pt-[clamp(80px,9vw,130px)] pb-[clamp(64px,7vw,96px)]`}>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h2 id="next-h" className="m-0 font-[family-name:var(--font-display)] text-[clamp(48px,5.6vw,96px)] leading-[0.95] font-semibold tracking-[-0.042em] text-midnight">
              {tx.nextH[0]} <span className="text-ink3">{tx.nextH[1]}</span>
            </h2>
            <p className="m-0 max-w-[380px] text-[17px] leading-[1.55] text-ink2">{tx.nextLead}</p>
          </div>
          <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {tx.next.map(([n, h, p]) => (
              <li key={n} className="box-border flex min-h-[260px] flex-col gap-[18px] rounded-[28px] border border-[#D3D7E0] bg-white p-7">
                <span className="text-[15px] font-medium text-[#0B6F80]">{n}</span>
                <h3 className="mt-auto mb-0 font-[family-name:var(--font-display)] text-[clamp(36px,3.4vw,52px)] leading-[0.95] font-semibold tracking-[-0.04em] text-midnight">{h}</h3>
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
