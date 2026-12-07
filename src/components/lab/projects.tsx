import type { ReactNode } from "react";
import type { Status } from "../ui";
import type { Lang, T } from "@/lib/i18n";

export type Kind = "web" | "sys" | "auto" | "ai";

type Text = {
  title: string;
  layer: string;
  line: string;
  problem: string;
  built: string[];
  stands: string;
  results: string;
  stack: string;
};

export type Project = Text & {
  id: string;
  kind: Kind;
  color: string;
  status: Status;
  tileBg: string;
  /** Live site, for client work. The only place the client is named. */
  url?: string;
  visual: (lang: Lang) => ReactNode;
};

/* ---------- tile visuals (decorative, demo data) ---------- */
function VBook(lang: Lang) {
  const el = lang === "el";
  return (
    <div className="box-border flex h-[250px] w-[220px] flex-col gap-2.5 rounded-t-[22px] bg-ice px-4 py-[18px] text-midnight">
      <div className="flex justify-between text-[11.5px] font-semibold"><span>Studio Nails</span><span className="text-ink3">{el ? "Παρ 21" : "Fri 21"}</span></div>
      <div className="flex flex-col gap-1.5 text-[11px]">
        <div className="flex justify-between rounded-lg bg-mist px-2.5 py-2 text-ink3"><span>17:00</span><span>{el ? "Κλεισμένο" : "Taken"}</span></div>
        <div className="flex justify-between rounded-lg bg-midnight px-2.5 py-2 font-semibold text-ice"><span>17:30 · {el ? "Μαρία" : "Maria"}</span><span>{el ? "Επιλογή" : "Selected"}</span></div>
        <div className="flex justify-between rounded-lg bg-mist px-2.5 py-2"><span>18:15 · {el ? "Ελένη" : "Elena"}</span><span className="text-ink3">{el ? "Ελεύθερο" : "Free"}</span></div>
      </div>
      <div className="mt-auto rounded-lg bg-accent p-2.5 text-center text-xs font-semibold">{el ? "Επιβεβαίωση κράτησης" : "Confirm booking"}</div>
    </div>
  );
}
function VSite(lang: Lang) {
  const el = lang === "el";
  return (
    <div className="box-border flex h-[220px] w-[86%] flex-col gap-2.5 rounded-t-[14px] bg-ice p-4 text-midnight">
      <div className="flex justify-between text-[10.5px] text-ink3"><span className="font-bold text-midnight">Riverside Clinic</span><span>{el ? "Υπηρεσίες · Ομάδα · Ραντεβού" : "Services · Team · Book"}</span></div>
      <div className="display text-[34px] leading-[0.9] tracking-[-0.02em]">{el ? "Φροντίδα στα" : "Care that fits"}<br />{el ? "μέτρα σας." : "your week."}</div>
      <div className="flex gap-2">
        <span className="rounded-md bg-midnight px-2.5 py-[7px] text-[10.5px] text-ice">{el ? "Κλείστε ραντεβού" : "Book a visit"}</span>
        <span className="rounded-md bg-canvas px-2.5 py-[7px] text-[10.5px]">{el ? "Οι υπηρεσίες μας" : "Our services"}</span>
      </div>
    </div>
  );
}
function VDash(lang: Lang) {
  const el = lang === "el";
  const kpis = el ? [["Συγχρονισμένες παραγγελίες", "1.284"], ["Χειροκίνητα βήματα", "0"]] : [["Orders synced", "1,284"], ["Manual steps", "0"]];
  return (
    <div className="box-border flex h-[220px] w-[86%] flex-col gap-2.5 rounded-t-[14px] border border-b-0 border-line2 bg-raised p-4">
      <span className="mono text-[10px] text-mute2">{el ? "ΛΕΙΤΟΥΡΓΙΕΣ · ΔΕΔΟΜΕΝΑ ΕΠΙΔΕΙΞΗΣ" : "OPERATIONS · DEMO DATA"}</span>
      <div className="grid grid-cols-2 gap-2">
        {kpis.map(([l, v]) => (
          <div key={l} className="rounded-[10px] bg-high px-3 py-2.5">
            <div className="truncate text-[10px] text-mute2">{l}</div>
            <div className="display text-[26px] leading-none tracking-normal text-ice">{v}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-1 items-end gap-1.5">
        {[35, 50, 45, 70, 62, 92].map((h, i) => (
          <div key={i} className={`flex-1 rounded-[3px] ${i === 5 ? "bg-accent" : "bg-line2"}`} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}
function Join() {
  return <div className="ml-6 h-3.5 w-0.5 bg-line2" />;
}
function VFlow(lang: Lang) {
  const el = lang === "el";
  return (
    <div className="flex w-[86%] flex-col self-center">
      <div className="flex items-center gap-2.5 rounded-[10px] border border-line2 bg-raised px-3.5 py-[11px]"><span className="mono text-[9.5px] text-accent">{el ? "ΕΝΑΥΣΜΑ" : "TRIGGER"}</span><span className="text-[12.5px] text-ice">{el ? "Ήρθε αίτημα προσφοράς" : "Quote request received"}</span></div>
      <Join />
      <div className="flex items-center gap-2.5 rounded-[10px] border border-line2 bg-raised px-3.5 py-[11px]"><span className="mono text-[9.5px] text-l3-soft">{el ? "ΑΝΑΜΟΝΗ" : "WAIT"}</span><span className="text-[12.5px] text-ice">{el ? "Καμία απάντηση σε 2 μέρες" : "No reply after 2 days"}</span></div>
      <Join />
      <div className="flex items-center gap-2.5 rounded-[10px] bg-ice px-3.5 py-[11px] text-midnight"><span className="mono text-[9.5px] text-l3-ink">{el ? "ΕΝΕΡΓΕΙΑ" : "ACTION"}</span><span className="text-[12.5px]">{el ? "Στάλθηκε φιλική υπενθύμιση" : "Friendly follow-up sent"}</span></div>
    </div>
  );
}
function VChat(lang: Lang) {
  const el = lang === "el";
  return (
    <div className="box-border flex h-[250px] w-[230px] flex-col gap-2 rounded-t-[22px] bg-ice p-4 text-midnight">
      <div className="flex items-center gap-2 border-b border-chip pb-2 text-[11.5px] font-semibold"><span className="size-2 rounded-full bg-l3" />{el ? "Υποδοχή · βοηθός" : "Front desk · assistant"}</div>
      <span className="max-w-[85%] self-start rounded-[12px_12px_12px_4px] bg-mist px-[11px] py-2 text-xs leading-[17px]">{el ? "Είστε ανοιχτά την Κυριακή;" : "Are you open on Sunday?"}</span>
      <span className="max-w-[85%] self-end rounded-[12px_12px_4px_12px] bg-midnight px-[11px] py-2 text-xs leading-[17px] text-ice">{el ? "Τις Κυριακές είμαστε κλειστά. Το Σάββατο έχει 11:30 ελεύθερο. Να το κλείσω;" : "We're closed Sundays. Saturday has 11:30 free. Book it?"}</span>
      <span className="max-w-[85%] self-start rounded-[12px_12px_12px_4px] bg-mist px-[11px] py-2 text-xs leading-[17px]">{el ? "Ναι, παρακαλώ" : "Yes please"}</span>
    </div>
  );
}
function VMenu(lang: Lang) {
  const el = lang === "el";
  return (
    <div className="box-border flex h-[220px] w-[86%] flex-col gap-2.5 rounded-t-[14px] bg-[#F6F1E9] p-4 text-[#2A211A]">
      <div className="flex justify-between text-[10.5px]"><span className="font-bold">Taverna Limani</span><span className="text-[#6B5B4D]">{el ? "Μενού · Κράτηση τραπεζιού" : "Menu · Book a table"}</span></div>
      <div className="display text-[34px] leading-[0.9] tracking-[-0.02em]">{el ? "Δίπλα στο λιμάνι" : "By the harbour"}<br />{el ? "από το 1987." : "since 1987."}</div>
      <div className="flex gap-2">
        <span className="rounded-md bg-[#2A211A] px-2.5 py-[7px] text-[10.5px] text-[#F6F1E9]">{el ? "Κλείστε τραπέζι" : "Book a table"}</span>
        <span className="rounded-md bg-[#E9DFD0] px-2.5 py-[7px] text-[10.5px]">{el ? "Το μενού απόψε" : "Tonight's menu"}</span>
      </div>
    </div>
  );
}

/* ---------- client work: simplified mock-ups of the live sites ---------- */
function VDairy(lang: Lang) {
  const el = lang === "el";
  return (
    <div className="box-border flex h-[200px] w-[86%] flex-col gap-2.5 rounded-t-[14px] bg-card p-4 text-[#1B2A4A]">
      <div className="flex justify-between text-[10.5px] text-[#5B6474]">
        <span>{el ? "Προϊόντα / Χαλλούμι" : "Products / Halloumi"}</span>
        <span><b className="text-[#1B2A4A]">ΕΛ</b> · EN</span>
      </div>
      <span className="self-start rounded-full bg-[#FFE9A8] px-2 py-[3px] text-[9.5px] font-semibold">{el ? "ΠΟΠ" : "PDO"}</span>
      <div className="display text-[30px] leading-[0.9] tracking-[-0.02em]">{el ? "Ώριμο χαλλούμι" : "Mature halloumi"}</div>
      <div className="grid grid-cols-2 gap-1.5 text-[10px]">
        <span className="rounded-md bg-[#F4EFE6] px-2 py-1.5">{el ? "Γάλα · Πρόβειο, γίδινο" : "Milk · Sheep, goat"}</span>
        <span className="rounded-md bg-[#F4EFE6] px-2 py-1.5">{el ? "Φύλαξη · 0–6°C" : "Storage · 0–6°C"}</span>
      </div>
      <div className="mt-auto rounded-md bg-[#1F4FA3] p-2 text-center text-[11px] font-semibold text-card">{el ? "Τιμές χονδρικής" : "Request wholesale prices"}</div>
    </div>
  );
}
function VHomes(lang: Lang) {
  const el = lang === "el";
  const rows: [string, string, boolean][] = el
    ? [["Διαμ. 101 · 2 υπν.", "Υπό κατασκευή", false], ["Διαμ. 201 · 2 υπν.", "Υπό κατασκευή", false], ["Κίτι · Κατοικία 15", "Πωλήθηκε", true]]
    : [["Apt 101 · 2 bed", "Under construction", false], ["Apt 201 · 2 bed", "Under construction", false], ["Kiti · House 15", "Sold", true]];
  return (
    <div className="box-border flex h-[200px] w-[86%] flex-col gap-2.5 rounded-t-[14px] bg-ice p-4 text-midnight">
      <div className="flex justify-between text-[10.5px] text-ink3">
        <span className="font-bold text-midnight">{el ? "Διαμερίσματα Λιβάδια" : "Livadia Apartments"}</span>
        <span>{el ? "Λάρνακα" : "Larnaca"}</span>
      </div>
      <div className="display text-[26px] leading-[0.9] tracking-[-0.02em]">{el ? "Διαλέξτε σπίτι." : "Choose a home."}</div>
      <div className="flex flex-col gap-1.5 text-[10.5px]">
        {rows.map(([n, st, sold]) => (
          <div key={n} className="flex justify-between rounded-md bg-mist px-2.5 py-[7px]">
            <span className={sold ? "text-ink3 line-through" : ""}>{n}</span>
            <span className={`rounded-full px-2 text-[9.5px] ${sold ? "bg-midnight text-ice" : "bg-tag"}`}>{st}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const BASE: Omit<Project, keyof Text>[] = [
  { id: "dairy", kind: "web", color: "#38E8FF", status: "CLIENT", tileBg: "bg-[#EADFCB]", url: "https://gandikesesltd.com.cy/", visual: VDairy },
  { id: "homes", kind: "web", color: "#38E8FF", status: "CLIENT", tileBg: "bg-midnight", url: "https://adhomeshelder.com/", visual: VHomes },
  { id: "book", kind: "sys", color: "#3B82F6", status: "IN DEVELOPMENT", tileBg: "bg-midnight", visual: VBook },
  { id: "clinic", kind: "web", color: "#38E8FF", status: "CONCEPT", tileBg: "bg-stone", visual: VSite },
  { id: "ops", kind: "sys", color: "#3B82F6", status: "CONCEPT", tileBg: "bg-midnight", visual: VDash },
  { id: "follow", kind: "auto", color: "#8B5CF6", status: "CONCEPT", tileBg: "bg-midnight", visual: VFlow },
  { id: "desk", kind: "ai", color: "#8B5CF6", status: "IN DEVELOPMENT", tileBg: "bg-stone", visual: VChat },
  { id: "taverna", kind: "web", color: "#38E8FF", status: "CONCEPT", tileBg: "bg-midnight", visual: VMenu },
];

const TEXT: T<Text[]> = {
  en: [
    { title: "Cheese producer website", layer: "Layer 1 · Website",
      line: "The first website for a family halloumi maker in Limassol: products, story and trade enquiries, in Greek and English.",
      problem: "A family dairy with PDO halloumi, international food-safety certifications and export customers had no website at all. Shops, restaurants and buyers abroad had nowhere to check the products, the certifications or who to contact.",
      built: ["Bilingual site in Greek and English", "Catalogue of 18 products with ingredients, storage and PDO details", "Trade enquiry form for retail, HoReCa, distribution and export", "Family history, certifications and awards", "Recipes linked to the products they use"],
      stands: "Live. The company’s first website, built so trade buyers in Cyprus and abroad can check products and certifications and get in touch in one place.", results: "measured results to follow", stack: "Django, Python, Greek and English" },
    { title: "Property developer website", layer: "Layer 1 · Website",
      line: "Projects and homes for sale from a Larnaca developer, with the status of every unit.",
      problem: "A developer selling new apartments and houses around Larnaca needed buyers and investors to see what’s available, what’s being built and what’s already sold, without calling the sales office first.",
      built: ["A page for each development", "Listings for every apartment and house, with location and status", "Area guide: airport, beaches, schools, healthcare and shopping", "Enquiry form and newsletter sign-up"],
      stands: "Live. Three developments listed so far, in Livadia, Kiti and Aradippou. Two are sold out.", results: "measured results to follow", stack: "Django, Python" },
    { title: "ElIT Booking", layer: "Layer 2 · System",
      line: "Online booking for salons: services, staff calendars and automatic reminders.",
      problem: "Small salons take bookings by phone, Instagram DMs and a paper diary. Double bookings and no-shows cost them time every week.",
      built: ["Booking page with services and staff", "Shared calendar for the team", "Automatic confirmations and reminders"],
      stands: "Our own product, in development. A pilot with a small number of salons comes next.", results: "published after the pilot", stack: "Next.js, Postgres, SMS API" },
    { title: "Clinic website", layer: "Layer 1 · Website",
      line: "A service site built around one action: booking a visit.",
      problem: "Clinic websites often bury the one thing patients came for. Phone lines fill up with questions the site could answer.",
      built: ["Service pages written for patients", "One clear booking action on every page", "Team and opening hours that are easy to update"],
      stands: "A design concept to show our approach to service websites. Not built for a real clinic.", results: "not applicable, this is a concept", stack: "Next.js, headless CMS" },
    { title: "Operations dashboard", layer: "Layer 2 · System",
      line: "Orders, stock and staff in one view, synced from the tools you already use. Demo data.",
      problem: "Owners check four apps and a spreadsheet to answer one question: how is this week going?",
      built: ["One screen for orders, stock and staff", "Data synced from existing tools", "Weekly summary by email"],
      stands: "A concept with demo data, used to explore how dashboards should read for non-technical owners.", results: "not applicable, this is a concept", stack: "React, APIs, scheduled jobs" },
    { title: "Quote follow-up", layer: "Layer 3 · Automation",
      line: "Quotes that chase themselves: polite follow-ups when nobody replies.",
      problem: "Quotes go out, then nobody follows up because everyone is busy. Interested customers simply forget.",
      built: ["Trigger when a quote is sent", "Timed, personal follow-up emails", "Stops automatically when the customer replies"],
      stands: "A concept flow we use to show clients how automation fits their existing email and CRM.", results: "not applicable, this is a concept", stack: "Workflow engine, email, CRM API" },
    { title: "Front-desk assistant", layer: "Layer 3 · AI",
      line: "Answers common questions and offers real free slots from the booking calendar.",
      problem: "The same questions arrive every day: opening hours, prices, free slots. Answering them takes the team away from customers in front of them.",
      built: ["Answers drawn only from the business’s own information", "Live free slots from the booking system", "Hands over to a person when unsure"],
      stands: "In development alongside ElIT Booking. We will pilot it only where it clearly helps.", results: "published after the pilot", stack: "LLM API, booking API, guardrails" },
    { title: "Restaurant website", layer: "Layer 1 · Website",
      line: "Tonight’s menu and table booking, readable on a phone in bright sunlight.",
      problem: "Visitors look up restaurants on their phones, outdoors, in a hurry. Most sites load slowly and hide the menu in a PDF.",
      built: ["Menu as fast, readable pages, not a PDF", "Table booking in two taps", "Owner can update daily specials"],
      stands: "A design concept for hospitality clients. Names and details are invented.", results: "not applicable, this is a concept", stack: "Next.js, headless CMS" },
  ],
  el: [
    { title: "Ιστοσελίδα τυροκομείου", layer: "Επίπεδο 1 · Ιστοσελίδα",
      line: "Η πρώτη ιστοσελίδα μιας οικογενειακής τυροκομίας χαλλουμιού στη Λεμεσό: προϊόντα, ιστορία και αιτήματα συνεργασίας, στα ελληνικά και στα αγγλικά.",
      problem: "Μια οικογενειακή τυροκομία με χαλλούμι ΠΟΠ, διεθνείς πιστοποιήσεις ασφάλειας τροφίμων και πελάτες στο εξωτερικό δεν είχε καθόλου ιστοσελίδα. Καταστήματα, εστιατόρια και αγοραστές στο εξωτερικό δεν είχαν πού να δουν τα προϊόντα, τις πιστοποιήσεις ή με ποιον να μιλήσουν.",
      built: ["Δίγλωσση ιστοσελίδα, στα ελληνικά και στα αγγλικά", "Κατάλογος 18 προϊόντων με συστατικά, φύλαξη και στοιχεία ΠΟΠ", "Φόρμα συνεργασίας για λιανική, HoReCa, διανομή και εξαγωγές", "Η ιστορία της οικογένειας, πιστοποιήσεις και βραβεία", "Συνταγές συνδεδεμένες με τα προϊόντα που χρησιμοποιούν"],
      stands: "Σε λειτουργία. Η πρώτη ιστοσελίδα της εταιρείας, φτιαγμένη ώστε οι επαγγελματίες αγοραστές στην Κύπρο και στο εξωτερικό να βλέπουν προϊόντα και πιστοποιήσεις και να επικοινωνούν από ένα σημείο.", results: "οι μετρήσεις θα ακολουθήσουν", stack: "Django, Python, ελληνικά και αγγλικά" },
    { title: "Ιστοσελίδα κατασκευαστικής", layer: "Επίπεδο 1 · Ιστοσελίδα",
      line: "Έργα και κατοικίες προς πώληση από κατασκευαστική εταιρεία της Λάρνακας, με την κατάσταση κάθε μονάδας.",
      problem: "Μια εταιρεία που πουλά νέα διαμερίσματα και κατοικίες γύρω από τη Λάρνακα ήθελε αγοραστές και επενδυτές να βλέπουν τι είναι διαθέσιμο, τι χτίζεται και τι έχει ήδη πωληθεί, χωρίς να τηλεφωνούν πρώτα στο γραφείο πωλήσεων.",
      built: ["Σελίδα για κάθε έργο", "Καταχώριση κάθε διαμερίσματος και κατοικίας, με τοποθεσία και κατάσταση", "Οδηγός περιοχής: αεροδρόμιο, παραλίες, σχολεία, υγεία και αγορές", "Φόρμα επικοινωνίας και εγγραφή στο newsletter"],
      stands: "Σε λειτουργία. Τρία έργα μέχρι στιγμής, στα Λιβάδια, στο Κίτι και στην Αραδίππου. Τα δύο έχουν πουληθεί ολόκληρα.", results: "οι μετρήσεις θα ακολουθήσουν", stack: "Django, Python" },
    { title: "ElIT Booking", layer: "Επίπεδο 2 · Σύστημα",
      line: "Online κρατήσεις για σαλόνια ομορφιάς: υπηρεσίες, ημερολόγια προσωπικού και αυτόματες υπενθυμίσεις.",
      problem: "Τα μικρά σαλόνια κλείνουν ραντεβού από το τηλέφωνο, τα μηνύματα στο Instagram και ένα χάρτινο ημερολόγιο. Οι διπλοκρατήσεις και τα ραντεβού που χάνονται κοστίζουν χρόνο κάθε εβδομάδα.",
      built: ["Σελίδα κρατήσεων με υπηρεσίες και προσωπικό", "Κοινό ημερολόγιο για την ομάδα", "Αυτόματες επιβεβαιώσεις και υπενθυμίσεις"],
      stands: "Δικό μας προϊόν, σε ανάπτυξη. Επόμενο βήμα: πιλοτική λειτουργία με λίγα σαλόνια.", results: "θα δημοσιευτούν μετά την πιλοτική φάση", stack: "Next.js, Postgres, SMS API" },
    { title: "Ιστοσελίδα κλινικής", layer: "Επίπεδο 1 · Ιστοσελίδα",
      line: "Μια ιστοσελίδα υπηρεσιών χτισμένη γύρω από μία ενέργεια: το κλείσιμο ραντεβού.",
      problem: "Οι ιστοσελίδες κλινικών συχνά κρύβουν αυτό ακριβώς που ψάχνουν οι ασθενείς. Τα τηλέφωνα γεμίζουν με ερωτήσεις που θα μπορούσε να απαντά η ιστοσελίδα.",
      built: ["Σελίδες υπηρεσιών γραμμένες για ασθενείς", "Μία καθαρή επιλογή ραντεβού σε κάθε σελίδα", "Ομάδα και ωράριο που ενημερώνονται εύκολα"],
      stands: "Σχεδιαστική ιδέα που δείχνει την προσέγγισή μας στις ιστοσελίδες υπηρεσιών. Δεν φτιάχτηκε για πραγματική κλινική.", results: "δεν ισχύει, είναι ιδέα", stack: "Next.js, headless CMS" },
    { title: "Πίνακας λειτουργιών", layer: "Επίπεδο 2 · Σύστημα",
      line: "Παραγγελίες, απόθεμα και προσωπικό σε μία οθόνη, συγχρονισμένα από τα εργαλεία που ήδη χρησιμοποιείτε. Δεδομένα επίδειξης.",
      problem: "Οι ιδιοκτήτες ανοίγουν τέσσερις εφαρμογές και ένα spreadsheet για να απαντήσουν σε μία ερώτηση: πώς πάει αυτή η εβδομάδα;",
      built: ["Μία οθόνη για παραγγελίες, απόθεμα και προσωπικό", "Δεδομένα συγχρονισμένα από υπάρχοντα εργαλεία", "Εβδομαδιαία σύνοψη με email"],
      stands: "Ιδέα με δεδομένα επίδειξης, για να δούμε πώς πρέπει να διαβάζεται ένας πίνακας από μη τεχνικούς ιδιοκτήτες.", results: "δεν ισχύει, είναι ιδέα", stack: "React, APIs, προγραμματισμένες εργασίες" },
    { title: "Follow-up προσφορών", layer: "Επίπεδο 3 · Αυτοματισμός",
      line: "Προσφορές που «κυνηγούν» μόνες τους: ευγενικές υπενθυμίσεις όταν δεν απαντά κανείς.",
      problem: "Οι προσφορές φεύγουν και μετά κανείς δεν τις ακολουθεί, γιατί όλοι είναι απασχολημένοι. Οι ενδιαφερόμενοι πελάτες απλώς ξεχνούν.",
      built: ["Έναυσμα όταν στέλνεται μια προσφορά", "Προσωπικά email υπενθύμισης σε σωστό χρόνο", "Σταματά αυτόματα όταν απαντήσει ο πελάτης"],
      stands: "Ιδέα ροής που χρησιμοποιούμε για να δείχνουμε πώς ο αυτοματισμός ταιριάζει στο email και στο CRM που ήδη έχετε.", results: "δεν ισχύει, είναι ιδέα", stack: "Workflow engine, email, CRM API" },
    { title: "Βοηθός υποδοχής", layer: "Επίπεδο 3 · AI",
      line: "Απαντά σε συχνές ερωτήσεις και προτείνει πραγματικά ελεύθερα ραντεβού από το ημερολόγιο κρατήσεων.",
      problem: "Οι ίδιες ερωτήσεις έρχονται κάθε μέρα: ωράριο, τιμές, ελεύθερες ώρες. Οι απαντήσεις παίρνουν την ομάδα μακριά από τους πελάτες που έχει μπροστά της.",
      built: ["Απαντήσεις μόνο από τις πληροφορίες της ίδιας της επιχείρησης", "Ζωντανά ελεύθερα ραντεβού από το σύστημα κρατήσεων", "Περνά τη συζήτηση σε άνθρωπο όταν δεν είναι σίγουρος"],
      stands: "Σε ανάπτυξη μαζί με το ElIT Booking. Θα το δοκιμάσουμε πιλοτικά μόνο όπου βοηθά ξεκάθαρα.", results: "θα δημοσιευτούν μετά την πιλοτική φάση", stack: "LLM API, API κρατήσεων, δικλείδες ασφαλείας" },
    { title: "Ιστοσελίδα εστιατορίου", layer: "Επίπεδο 1 · Ιστοσελίδα",
      line: "Το μενού της ημέρας και κράτηση τραπεζιού, ευανάγνωστα στο κινητό ακόμα και κάτω από τον ήλιο.",
      problem: "Οι επισκέπτες ψάχνουν εστιατόρια στο κινητό, έξω, βιαστικά. Οι περισσότερες ιστοσελίδες αργούν να φορτώσουν και κρύβουν το μενού σε ένα PDF.",
      built: ["Μενού σε γρήγορες, ευανάγνωστες σελίδες, όχι PDF", "Κράτηση τραπεζιού με δύο αγγίγματα", "Ο ιδιοκτήτης ενημερώνει μόνος του τα πιάτα ημέρας"],
      stands: "Σχεδιαστική ιδέα για επιχειρήσεις εστίασης. Τα ονόματα και οι λεπτομέρειες είναι επινοημένα.", results: "δεν ισχύει, είναι ιδέα", stack: "Next.js, headless CMS" },
  ],
};

export const getProjects = (lang: Lang): Project[] => BASE.map((b, i) => ({ ...b, ...TEXT[lang][i] }));

export const FILTERS: T<[Kind | "all", string][]> = {
  en: [["all", "All"], ["web", "Websites"], ["sys", "Systems"], ["auto", "Automation"], ["ai", "AI"]],
  el: [["all", "Όλα"], ["web", "Ιστοσελίδες"], ["sys", "Συστήματα"], ["auto", "Αυτοματισμοί"], ["ai", "AI"]],
};
