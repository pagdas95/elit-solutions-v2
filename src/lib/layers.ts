import type { T } from "./i18n";

export type Layer = {
  key: "L1" | "L2" | "L3" | "F";
  name: string;
  upper: string;
  title: string;
  color: string; // marker / border colour
  textColor: string; // label colour on midnight
  desc: string;
  items: string[];
  status: string;
};

/** Service layers as shown in "The stack" on Home. */
const EN: Layer[] = [
  {
    key: "L1", name: "Interface", upper: "INTERFACE", title: "Web Experiences",
    color: "#38E8FF", textColor: "#38E8FF",
    desc: "Websites and landing pages that explain what you do and bring in enquiries.",
    items: ["Company and marketing websites", "Landing pages for campaigns", "SEO foundations and analytics"],
    status: "AVAILABLE NOW",
  },
  {
    key: "L2", name: "Systems", upper: "SYSTEMS", title: "Custom Software and Booking",
    color: "#3B82F6", textColor: "#93C5FD",
    desc: "Tools shaped around how your business runs: bookings, client portals and dashboards.",
    items: ["Web apps and client portals", "Online booking for salons and clinics", "Internal dashboards"],
    status: "AVAILABLE NOW · BOOKING IN PILOT",
  },
  {
    key: "L3", name: "Intelligence", upper: "INTELLIGENCE", title: "Automation and AI",
    color: "#8B5CF6", textColor: "#A78BFA",
    desc: "The repetitive work, done by software: follow-ups, reminders and data moving between tools.",
    items: ["Workflow automation", "Third-party integrations", "AI assistants (in development)"],
    status: "AUTOMATION NOW · AI IN DEVELOPMENT",
  },
  {
    key: "F", name: "Foundation", upper: "CLOUD AND INTEGRATIONS", title: "Cloud and Integrations",
    color: "#7D8796", textColor: "#CDD5E0",
    desc: "Hosting, APIs and deployment, set up properly inside every project we deliver.",
    items: ["Hosting and deployment", "APIs and webhooks", "Monitoring and backups"],
    status: "INCLUDED IN EVERY PROJECT",
  },
];

const EL: Layer[] = [
  {
    ...EN[0], name: "Διεπαφή", upper: "ΔΙΕΠΑΦΗ", title: "Ιστοσελίδες",
    desc: "Ιστοσελίδες και landing pages που εξηγούν τι κάνετε και φέρνουν αιτήματα.",
    items: ["Εταιρικές ιστοσελίδες και ιστοσελίδες marketing", "Landing pages για καμπάνιες", "Βάσεις SEO και στατιστικά"],
    status: "ΔΙΑΘΕΣΙΜΟ ΤΩΡΑ",
  },
  {
    ...EN[1], name: "Συστήματα", upper: "ΣΥΣΤΗΜΑΤΑ", title: "Λογισμικό και κρατήσεις",
    desc: "Εργαλεία φτιαγμένα γύρω από τον τρόπο που δουλεύει η επιχείρησή σας: κρατήσεις, πύλες πελατών και πίνακες ελέγχου.",
    items: ["Web εφαρμογές και πύλες πελατών", "Online κρατήσεις για σαλόνια και κλινικές", "Εσωτερικοί πίνακες ελέγχου"],
    status: "ΔΙΑΘΕΣΙΜΟ ΤΩΡΑ · ΚΡΑΤΗΣΕΙΣ ΣΕ ΠΙΛΟΤΙΚΗ ΦΑΣΗ",
  },
  {
    ...EN[2], name: "Ευφυΐα", upper: "ΕΥΦΥΪΑ", title: "Αυτοματισμοί και AI",
    desc: "Η επαναλαμβανόμενη δουλειά, από λογισμικό: υπενθυμίσεις, follow-ups και δεδομένα που περνούν μόνα τους από εργαλείο σε εργαλείο.",
    items: ["Αυτοματισμοί ροών εργασίας", "Διασυνδέσεις με εργαλεία τρίτων", "AI βοηθοί (σε ανάπτυξη)"],
    status: "ΑΥΤΟΜΑΤΙΣΜΟΙ ΤΩΡΑ · AI ΣΕ ΑΝΑΠΤΥΞΗ",
  },
  {
    ...EN[3], name: "Θεμέλια", upper: "CLOUD ΚΑΙ ΔΙΑΣΥΝΔΕΣΕΙΣ", title: "Cloud και διασυνδέσεις",
    desc: "Φιλοξενία, APIs και deployment, στημένα σωστά μέσα σε κάθε έργο που παραδίδουμε.",
    items: ["Φιλοξενία και deployment", "APIs και webhooks", "Παρακολούθηση και αντίγραφα ασφαλείας"],
    status: "ΠΕΡΙΛΑΜΒΑΝΕΤΑΙ ΣΕ ΚΑΘΕ ΕΡΓΟ",
  },
];

export const LAYERS: T<Layer[]> = { en: EN, el: EL };
