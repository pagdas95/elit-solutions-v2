import type { ReactNode } from "react";
import { ProcessStepper } from "@/components/services/ProcessStepper";
import { FaqSection } from "@/components/FaqSection";
import { CtaBlock, DarkSheet, Footer } from "@/components/SiteFooter";
import { Arrow, Check } from "@/components/icons";
import { wrap } from "@/components/ui";
import { PageHero } from "@/components/v29/PageHero";
import type { Faq } from "@/lib/site";
import type { Lang, T } from "@/lib/i18n";

export const SERVICES_META: T<[string, string]> = {
  en: ["Services", "Websites, booking and custom software, automation and AI, plus cloud and integrations. Four layers, one team that builds, hosts and looks after it."],
  el: ["Υπηρεσίες", "Ιστοσελίδες, κρατήσεις και λογισμικό κατά παραγγελία, αυτοματισμοί και AI, cloud και διασυνδέσεις. Τέσσερα επίπεδα, μία ομάδα που τα χτίζει, τα φιλοξενεί και τα φροντίζει."],
};

type Section = {
  id: string;
  key: string;
  dot: string;
  ink: string;
  title: string;
  lead: string;
  status: string;
  get: string[];
  fit: string[];
};

const STYLE = [
  { id: "l1", dot: "#38E8FF", ink: "text-accent-ink" },
  { id: "l2", dot: "#3B82F6", ink: "text-l2-ink" },
  { id: "l3", dot: "#8B5CF6", ink: "text-l3-ink" },
  { id: "f", dot: "#7D8796", ink: "text-ink3" },
];

type Content = {
  eyebrow: string;
  h: [string, string];
  lead: string;
  jumpsLabel: string;
  sections: Omit<Section, "id" | "dot" | "ink">[];
  jumpNames: string[];
  get: string;
  fit: string;
  inclH: string;
  inclLead: string;
  standards: [string, string][];
  faqH: [string, string];
  faq: Faq[];
  cta: [string, string];
};

const TX: T<Content> = {
  en: {
    eyebrow: "Services",
    h: ["Three layers, one foundation.", "One team."],
    lead: "Start with the layer you need today and add the next when your business is ready. Every project sits on the same foundation, and the same people build it, host it and look after it.",
    jumpsLabel: "Service layers",
    jumpNames: ["Websites", "Booking and custom software", "Automation and AI", "Cloud and integrations"],
    sections: [
      {
        key: "Layer 1 · Website", title: "Websites.",
        lead: "Websites and landing pages that explain what you do in seconds and turn visitors into enquiries.",
        status: "Available now",
        get: ["Company and marketing websites", "Landing pages for campaigns and launches", "Content structure and copy help", "SEO foundations and analytics"],
        fit: ["Your site looks dated or is hard to update", "Visitors read, then leave without contacting you", "You are launching something new"],
      },
      {
        key: "Layer 2 · System", title: "Booking and custom software.",
        lead: "Tools shaped around how your business runs: online booking, client portals and internal dashboards.",
        status: "Available now · booking in pilot",
        get: ["Online booking with staff calendars", "Client portals and web apps", "Internal dashboards", "Payments, confirmations and reminders"],
        fit: ["Bookings live in DMs and a notebook", "Off-the-shelf software almost fits", "Your team lives in too many spreadsheets"],
      },
      {
        key: "Layer 3 · Automation", title: "Automation and AI.",
        lead: "The repetitive work, done by software: follow-ups, reminders and data moving between your tools without copy and paste.",
        status: "Automation now · AI in development",
        get: ["Workflow automation", "Integrations between the tools you use", "Automatic follow-ups and reminders", "AI assistants for common questions (in development)"],
        fit: ["Your team copies data between tools by hand", "Leads go cold before anyone replies", "The same questions arrive every day"],
      },
      {
        key: "Foundation", title: "Cloud and integrations.",
        lead: "Hosting, APIs and deployment, set up properly in every project, so what we build stays fast and secure after launch.",
        status: "Included in every project",
        get: ["Hosting and deployment", "APIs and webhooks", "Monitoring and backups", "Security updates"],
        fit: ["Part of every project we deliver", "Also available for systems you already run", "You want one team to call when something breaks"],
      },
    ],
    get: "What you get",
    fit: "A good fit if",
    inclH: "In every project.",
    inclLead: "Whatever layer you start with, these come as standard.",
    standards: [
      ["Mobile-first build", "Designed and tested on real phones first, then scaled up."],
      ["Hosting and deployment", "Set up, secured and deployed. No separate hosting company to manage."],
      ["Analytics", "Know where enquiries come from, without drowning in dashboards."],
      ["Monitoring and backups", "We notice problems before your customers do."],
      ["SEO foundations", "Fast pages, clean structure and the basics search engines need."],
      ["Handover and training", "Short videos and notes so your team can run it day to day."],
    ],
    faqH: ["Questions.", "Straight answers."],
    faq: [
      ["How much does a project cost?", "It depends on scope, so we quote after the first call. You get a written, fixed quote for the agreed scope before any work starts."],
      ["How long does it take?", "The written plan gives you a timeline before you commit. Focused websites are the quickest; systems that connect several tools take longer."],
      ["Can you work with the tools we already use?", "Usually, yes. We connect common calendars, email, payment and accounting tools through their APIs. If something cannot be connected, the plan says so."],
      ["Who owns the website and the code?", "You do. Your domain, content and accounts are always in your name, and the code we write for you is yours once the final invoice is paid. Our own products, such as ElIT Booking, stay ours: you get a licence to use them while your plan is active."],
      ["Is the AI assistant available now?", "It is in development. Automation is available today; the assistant is being piloted, and we will tell you honestly whether it fits your case."],
    ],
    cta: ["Not sure which layer?", "Start with a call."],
  },
  el: {
    eyebrow: "Υπηρεσίες",
    h: ["Τρία επίπεδα, ένα θεμέλιο.", "Μία ομάδα."],
    lead: "Ξεκινήστε με το επίπεδο που χρειάζεστε σήμερα και προσθέστε το επόμενο όταν η επιχείρησή σας είναι έτοιμη. Κάθε έργο πατά στο ίδιο θεμέλιο, και οι ίδιοι άνθρωποι το χτίζουν, το φιλοξενούν και το φροντίζουν.",
    jumpsLabel: "Επίπεδα υπηρεσιών",
    jumpNames: ["Ιστοσελίδες", "Κρατήσεις και λογισμικό", "Αυτοματισμοί και AI", "Cloud και διασυνδέσεις"],
    sections: [
      {
        key: "Επίπεδο 1 · Ιστοσελίδα", title: "Ιστοσελίδες.",
        lead: "Ιστοσελίδες και landing pages που εξηγούν τι κάνετε μέσα σε δευτερόλεπτα και μετατρέπουν τους επισκέπτες σε αιτήματα.",
        status: "Διαθέσιμο τώρα",
        get: ["Εταιρικές ιστοσελίδες και ιστοσελίδες marketing", "Landing pages για καμπάνιες και λανσαρίσματα", "Δομή περιεχομένου και βοήθεια με τα κείμενα", "Βάσεις SEO και στατιστικά"],
        fit: ["Η ιστοσελίδα σας φαίνεται παλιά ή ενημερώνεται δύσκολα", "Οι επισκέπτες διαβάζουν και φεύγουν χωρίς να επικοινωνήσουν", "Ξεκινάτε κάτι καινούργιο"],
      },
      {
        key: "Επίπεδο 2 · Σύστημα", title: "Κρατήσεις και λογισμικό.",
        lead: "Εργαλεία φτιαγμένα γύρω από τον τρόπο που δουλεύει η επιχείρησή σας: online κρατήσεις, πύλες πελατών και εσωτερικοί πίνακες ελέγχου.",
        status: "Διαθέσιμο τώρα · κρατήσεις σε πιλοτική φάση",
        get: ["Online κρατήσεις με ημερολόγια προσωπικού", "Πύλες πελατών και web εφαρμογές", "Εσωτερικοί πίνακες ελέγχου", "Πληρωμές, επιβεβαιώσεις και υπενθυμίσεις"],
        fit: ["Οι κρατήσεις ζουν στα μηνύματα και σε ένα τετράδιο", "Τα έτοιμα προγράμματα σχεδόν ταιριάζουν", "Η ομάδα σας ζει μέσα σε πάρα πολλά spreadsheets"],
      },
      {
        key: "Επίπεδο 3 · Αυτοματισμός", title: "Αυτοματισμοί και AI.",
        lead: "Η επαναλαμβανόμενη δουλειά, από λογισμικό: follow-ups, υπενθυμίσεις και δεδομένα που περνούν από εργαλείο σε εργαλείο χωρίς αντιγραφή και επικόλληση.",
        status: "Αυτοματισμοί τώρα · AI σε ανάπτυξη",
        get: ["Αυτοματισμοί ροών εργασίας", "Διασυνδέσεις ανάμεσα στα εργαλεία που χρησιμοποιείτε", "Αυτόματα follow-ups και υπενθυμίσεις", "AI βοηθοί για συχνές ερωτήσεις (σε ανάπτυξη)"],
        fit: ["Η ομάδα σας περνά δεδομένα από εργαλείο σε εργαλείο με το χέρι", "Οι πελάτες «κρυώνουν» πριν απαντήσει κάποιος", "Οι ίδιες ερωτήσεις έρχονται κάθε μέρα"],
      },
      {
        key: "Θεμέλιο", title: "Cloud και διασυνδέσεις.",
        lead: "Φιλοξενία, APIs και deployment, στημένα σωστά σε κάθε έργο, ώστε ό,τι χτίζουμε να μένει γρήγορο και ασφαλές μετά την παράδοση.",
        status: "Περιλαμβάνεται σε κάθε έργο",
        get: ["Φιλοξενία και deployment", "APIs και webhooks", "Παρακολούθηση και αντίγραφα ασφαλείας", "Ενημερώσεις ασφαλείας"],
        fit: ["Μέρος κάθε έργου που παραδίδουμε", "Διαθέσιμο και για συστήματα που ήδη έχετε", "Θέλετε μία ομάδα να καλείτε όταν κάτι χαλάσει"],
      },
    ],
    get: "Τι παίρνετε",
    fit: "Ταιριάζει αν",
    inclH: "Σε κάθε έργο.",
    inclLead: "Με όποιο επίπεδο κι αν ξεκινήσετε, αυτά περιλαμβάνονται.",
    standards: [
      ["Πρώτα για κινητά", "Σχεδιασμένο και δοκιμασμένο πρώτα σε πραγματικά κινητά, μετά σε μεγαλύτερες οθόνες."],
      ["Φιλοξενία και deployment", "Στήσιμο, ασφάλεια και δημοσίευση. Χωρίς ξεχωριστή εταιρεία φιλοξενίας να διαχειρίζεστε."],
      ["Στατιστικά", "Ξέρετε από πού έρχονται τα αιτήματα, χωρίς να πνίγεστε σε πίνακες."],
      ["Παρακολούθηση και backups", "Βλέπουμε τα προβλήματα πριν τα δουν οι πελάτες σας."],
      ["Βάσεις SEO", "Γρήγορες σελίδες, καθαρή δομή και τα βασικά που χρειάζονται οι μηχανές αναζήτησης."],
      ["Παράδοση και εκπαίδευση", "Σύντομα βίντεο και σημειώσεις, ώστε η ομάδα σας να το διαχειρίζεται καθημερινά."],
    ],
    faqH: ["Ερωτήσεις.", "Ευθείες απαντήσεις."],
    faq: [
      ["Πόσο κοστίζει ένα έργο;", "Εξαρτάται από το αντικείμενο, γι’ αυτό δίνουμε προσφορά μετά την πρώτη κλήση. Παίρνετε γραπτή, σταθερή προσφορά για ό,τι συμφωνήσουμε, πριν ξεκινήσει οποιαδήποτε δουλειά."],
      ["Πόσο χρόνο παίρνει;", "Το γραπτό πλάνο σας δίνει χρονοδιάγραμμα πριν δεσμευτείτε. Οι απλές ιστοσελίδες είναι οι πιο γρήγορες· τα συστήματα που συνδέουν πολλά εργαλεία θέλουν περισσότερο χρόνο."],
      ["Μπορείτε να δουλέψετε με τα εργαλεία που ήδη χρησιμοποιούμε;", "Συνήθως ναι. Συνδέουμε ημερολόγια, email, εργαλεία πληρωμών και λογιστικής μέσω των APIs τους. Αν κάτι δεν μπορεί να συνδεθεί, το πλάνο το λέει ξεκάθαρα."],
      ["Σε ποιον ανήκει η ιστοσελίδα και ο κώδικας;", "Σε εσάς. Το domain, το περιεχόμενο και οι λογαριασμοί είναι πάντα στο όνομά σας, και ο κώδικας που γράφουμε για εσάς σας ανήκει μόλις εξοφληθεί το τελικό τιμολόγιο. Τα δικά μας προϊόντα, όπως το ElIT Booking, παραμένουν δικά μας: παίρνετε άδεια χρήσης όσο το πακέτο σας είναι ενεργό."],
      ["Είναι διαθέσιμος τώρα ο AI βοηθός;", "Είναι σε ανάπτυξη. Οι αυτοματισμοί είναι διαθέσιμοι σήμερα· ο βοηθός δοκιμάζεται πιλοτικά και θα σας πούμε ειλικρινά αν ταιριάζει στη δική σας περίπτωση."],
    ],
    cta: ["Δεν ξέρετε ποιο επίπεδο;", "Ξεκινήστε με μια κλήση."],
  },
};

const ic = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const ICONS: ReactNode[] = [
  <g key="i1"><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /></g>,
  <path key="i2" d="M4 15a4 4 0 0 1 2-7.5A6 6 0 0 1 17.5 8 4 4 0 0 1 18 16H6" />,
  <path key="i3" d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  <path key="i4" d="M3 12h4l2-5 4 10 2-5h6" />,
  <g key="i5"><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></g>,
  <path key="i6" d="M4 5h16v11H8l-4 4z" />,
];

export function ServicesView({ lang }: { lang: Lang }) {
  const tx = TX[lang];
  const sections: Section[] = tx.sections.map((c, i) => ({ ...STYLE[i], ...c }));
  const mocks = [<WebsiteMock key="w" lang={lang} />, <BookingMock key="b" lang={lang} />, <FlowMock key="f" lang={lang} />, <StatusMock key="s" lang={lang} />];
  return (
    <>
      <PageHero label={tx.eyebrow} title={[tx.h[0], tx.h[1]]} lead={tx.lead} />
      <nav
        aria-label={tx.jumpsLabel}
        data-nav="dark"
        className="ph-rise relative z-[2] grid grid-cols-1 gap-3 px-[clamp(18px,3vw,40px)] pb-[clamp(110px,10vw,150px)] [animation-delay:500ms] sm:grid-cols-2 lg:grid-cols-4"
      >
        {sections.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="el-jump group box-border flex min-h-[150px] flex-col gap-3.5 rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[rgba(10,14,24,0.55)] p-5 text-ice no-underline backdrop-blur-[10px]"
          >
            <span className="flex items-center justify-between text-[13px] font-medium text-[#AEB7C7]">
              <span className="inline-flex items-center gap-2">
                <span className="size-2.5 rounded-full" style={{ background: s.dot }} />
                {s.key}
              </span>
              <Arrow />
            </span>
            <span className="mt-auto font-[family-name:var(--font-display)] text-[30px] leading-[1] font-semibold tracking-[-0.03em]">
              {tx.jumpNames[i]}
            </span>
          </a>
        ))}
      </nav>

      <div data-nav="light" className="sheet29 -mt-14">
        <div className="h-[clamp(48px,6vw,80px)]" />
        {sections.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-h`}
            className={`${wrap} scroll-mt-20 ${i === sections.length - 1 ? "pb-[clamp(64px,7vw,96px)]" : "pb-[clamp(56px,6vw,88px)]"}`}
          >
            <div className="flex flex-wrap gap-x-16 gap-y-10 border-t border-[#D3D7E0] pt-[clamp(40px,5vw,64px)]">
              <div className="min-w-0 flex-[1_1_380px]">
                <div className="flex flex-col gap-[22px] md:sticky md:top-28">
                  <p className="m-0 inline-flex items-center gap-2.5 text-[15px] font-medium text-ink3">
                    <span className="size-2.5 rounded-full" style={{ background: s.dot }} />
                    {s.key}
                  </p>
                  <h2 id={`${s.id}-h`} className="m-0 font-[family-name:var(--font-display)] text-[clamp(48px,5.4vw,92px)] leading-[0.95] font-semibold tracking-[-0.042em] text-midnight [text-wrap:balance]">
                    {s.title.replace(/\.$/, "")}
                    <span style={{ color: s.dot }}>.</span>
                  </h2>
                  <p className="m-0 max-w-[440px] text-lg leading-7 text-ink2">{s.lead}</p>
                  <p className="m-0 inline-flex items-center gap-2 self-start rounded-full border border-[#D3D7E0] bg-white px-3.5 py-2 text-[13px] font-medium text-midnight">
                    <span className="size-1.5 rounded-full" style={{ background: s.dot }} />
                    {s.status}
                  </p>
                </div>
              </div>
              <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-4">
                <div aria-hidden="true" className="box-border rounded-[28px] bg-[radial-gradient(ellipse_80%_70%_at_80%_10%,rgba(56,232,255,0.14),transparent_60%),#070B14] p-[clamp(24px,4vw,48px)]">
                  <div className="mx-auto max-w-[460px]">{mocks[i]}</div>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <CheckCard title={tx.get} items={s.get} />
                  <CheckCard title={tx.fit} items={s.fit} />
                </div>
              </div>
            </div>
          </section>
        ))}

        <ProcessStepper lang={lang} />

        <section aria-labelledby="incl-h" className={`${wrap} flex flex-col gap-10 pb-[clamp(64px,7vw,96px)]`}>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h2 id="incl-h" className="m-0 font-[family-name:var(--font-display)] text-[clamp(48px,5.6vw,96px)] leading-[0.95] font-semibold tracking-[-0.042em] text-midnight">{tx.inclH}</h2>
            <p className="m-0 max-w-[400px] text-base leading-6 font-medium text-ink2">{tx.inclLead}</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tx.standards.map(([t, d], i) => (
              <div key={t} className="box-border flex min-h-[196px] flex-col gap-3.5 rounded-[28px] border border-[#D3D7E0] bg-white p-[26px]">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-midnight text-accent">
                  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" {...ic}>{ICONS[i]}</svg>
                </span>
                <h3 className="mt-2 mb-0 text-xl leading-[1.2] font-semibold tracking-[-0.01em] text-midnight">{t}</h3>
                <p className="m-0 text-[15px] leading-[23px] text-ink2">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <FaqSection lang={lang} line1={tx.faqH[0]} line2={tx.faqH[1]} items={tx.faq} />
        <div className="h-14" />
      </div>

      <DarkSheet>
        <CtaBlock lang={lang} line1={tx.cta[0]} line2={tx.cta[1]} />
        <Footer lang={lang} />
      </DarkSheet>
    </>
  );
}

function CheckCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-[28px] border border-[#D3D7E0] bg-white px-[26px] pt-6 pb-3.5">
      <h3 className="m-0 mb-3 text-[15px] font-medium text-[#0B6F80]">{title}</h3>
      <ul className="m-0 list-none p-0">
        {items.map((it) => (
          <li key={it} className="flex gap-2.5 border-t border-canvas py-3 text-base leading-6 text-midnight">
            <Check className="mt-1 flex-none" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WebsiteMock({ lang }: { lang: Lang }) {
  const el = lang === "el";
  return (
    <div className="overflow-hidden rounded-[14px] bg-ice shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-1.5 bg-chip px-3.5 py-2.5">
        <span className="size-2 rounded-full bg-hair" />
        <span className="size-2 rounded-full bg-hair" />
        <span className="size-2 rounded-full bg-hair" />
        <span className="mono ml-2.5 rounded-md bg-card px-2.5 py-[3px] text-[10px] text-ink3">yourbusiness.example</span>
      </div>
      <div className="flex flex-col gap-3.5 px-[22px] pt-[22px] pb-6 text-midnight">
        <div className="flex justify-between text-[10.5px] text-ink3">
          <span className="font-bold text-midnight">Harbour Studio</span>
          <span>{el ? "Έργα · Σχετικά · Επικοινωνία" : "Work · About · Contact"}</span>
        </div>
        <div className="display text-[40px] leading-[0.88] tracking-[-0.02em]">{el ? "Φτιαγμένο για" : "Built to be"}<br />{el ? "να σας βρίσκουν." : "found."}</div>
        <div className="flex gap-2">
          <span className="rounded-md bg-midnight px-3 py-2 text-[11px] text-ice">{el ? "Ζητήστε προσφορά" : "Get a quote"}</span>
          <span className="rounded-md bg-chip px-3 py-2 text-[11px]">{el ? "Η δουλειά μας" : "See our work"}</span>
        </div>
        <div className="mt-1.5 grid grid-cols-3 gap-2">
          <div className="h-[54px] rounded-lg bg-stone" />
          <div className="h-[54px] rounded-lg bg-chip" />
          <div className="h-[54px] rounded-lg bg-chip" />
        </div>
      </div>
    </div>
  );
}

function BookingMock({ lang }: { lang: Lang }) {
  const el = lang === "el";
  const days = el ? ["Πεμ", "Παρ", "Σαβ", "Κυρ"] : ["Thu", "Fri", "Sat", "Sun"];
  return (
    <div className="flex flex-col gap-3 rounded-[14px] bg-ice p-[18px] text-midnight shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex justify-between text-xs font-semibold">
        <span>{el ? "Επιλέξτε ώρα" : "Choose a time"}</span>
        <span className="text-ink3">{el ? "Πεμ 20 – Κυρ 23" : "Thu 20 – Sun 23"}</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5 text-center text-[11px]">
        {[[days[0], "20", "bg-mist"], [days[1], "21", "bg-midnight text-ice"], [days[2], "22", "bg-mist"], [days[3], "23", "bg-mist text-ghost"]].map(([d, n, c]) => (
          <span key={n} className={`rounded-lg py-2 ${c}`}>{d}<br /><b>{n}</b></span>
        ))}
      </div>
      <div className="flex flex-col gap-1.5 text-xs">
        <div className="flex justify-between rounded-lg bg-mist px-2.5 py-[9px] text-ink3"><span>10:00</span><span>{el ? "Κλεισμένο" : "Taken"}</span></div>
        <div className="flex justify-between rounded-lg border-[1.5px] border-midnight px-2.5 py-[9px] font-semibold"><span>{el ? "11:30 · Κούρεμα · Ελένη" : "11:30 · Haircut · Elena"}</span><span>{el ? "Επιλογή" : "Selected"}</span></div>
        <div className="flex justify-between rounded-lg bg-mist px-2.5 py-[9px]"><span>14:00</span><span className="text-ink3">{el ? "Ελεύθερο" : "Free"}</span></div>
      </div>
      <div className="rounded-lg bg-accent p-[11px] text-center text-[12.5px] font-semibold">{el ? "Επιβεβαίωση · υπενθύμιση με SMS" : "Confirm · reminder by SMS"}</div>
    </div>
  );
}

function FlowStep({ tag, tagC, text }: { tag: string; tagC: string; text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line2 bg-raised px-4 py-3.5">
      <span className={`mono text-[10px] ${tagC}`}>{tag}</span>
      <span className="text-sm text-ice">{text}</span>
    </div>
  );
}
function Join() {
  return <div className="ml-7 h-[22px] w-0.5 bg-line2" />;
}

function FlowMock({ lang }: { lang: Lang }) {
  const el = lang === "el";
  return (
    <div className="flex flex-col">
      <FlowStep tag={el ? "ΕΝΑΥΣΜΑ" : "TRIGGER"} tagC="text-accent" text={el ? "Νέο αίτημα από την ιστοσελίδα" : "New enquiry from the website"} />
      <Join />
      <FlowStep tag={el ? "ΕΝΕΡΓΕΙΑ" : "ACTION"} tagC="text-l3-soft" text={el ? "Μπήκε στο CRM, με ετικέτα υπηρεσίας" : "Added to your CRM, tagged by service"} />
      <Join />
      <FlowStep tag={el ? "ΕΝΕΡΓΕΙΑ" : "ACTION"} tagC="text-l3-soft" text={el ? "Προσωπική απάντηση με πρόταση για κλήση" : "Personal reply sent, call slot offered"} />
      <Join />
      <div className="flex flex-col gap-2 rounded-xl bg-ice px-4 py-3.5 text-midnight">
        <span className="mono text-[10px] text-l3-ink">{el ? "AI ΒΟΗΘΟΣ · ΣΕ ΑΝΑΠΤΥΞΗ" : "AI ASSISTANT · IN DEVELOPMENT"}</span>
        <span className="self-start rounded-[12px_12px_12px_4px] bg-mist px-3 py-2 text-[13px]">{el ? "Έχετε κάτι ελεύθερο το Σάββατο;" : "Do you have anything free on Saturday?"}</span>
        <span className="self-end rounded-[12px_12px_4px_12px] bg-midnight px-3 py-2 text-[13px] text-ice">{el ? "Ναι, 11:30 ή 14:00. Να σας κρατήσω μία;" : "Yes, 11:30 or 14:00. Shall I hold one?"}</span>
      </div>
    </div>
  );
}

function StatusMock({ lang }: { lang: Lang }) {
  const el = lang === "el";
  const rows = el
    ? [["Φιλοξενία", "ΣΕ ΛΕΙΤΟΥΡΓΙΑ"], ["Backups", "ΠΡΟΓΡΑΜΜΑΤΙΣΜΕΝΑ"], ["Πιστοποιητικό SSL", "ΕΓΚΥΡΟ"], ["API κρατήσεων → ημερολόγιο", "ΣΥΝΔΕΔΕΜΕΝΟ"]]
    : [["Hosting", "RUNNING"], ["Backups", "SCHEDULED"], ["SSL certificate", "VALID"], ["Booking API → calendar", "CONNECTED"]];
  return (
    <div className="rounded-[14px] border border-line2 bg-raised px-[18px] py-1.5">
      <div className="mono flex justify-between border-b border-line py-3.5 text-[11px] tracking-[0.08em] text-mute2">
        <span>{el ? "ΚΑΤΑΣΤΑΣΗ ΣΥΣΤΗΜΑΤΟΣ" : "SYSTEM STATUS"}</span>
        <span>{el ? "ΕΠΙΔΕΙΞΗ" : "DEMO"}</span>
      </div>
      {rows.map(([k, v], i) => (
        <div key={k} className={`flex items-center justify-between py-3.5 text-sm text-ice ${i < rows.length - 1 ? "border-b border-line" : ""}`}>
          <span>{k}</span>
          <span className="mono inline-flex items-center gap-2 text-[11px] text-fg2">
            <span className="size-[7px] rounded-full bg-accent" />
            {v}
          </span>
        </div>
      ))}
    </div>
  );
}

