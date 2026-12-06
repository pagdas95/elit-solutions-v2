import type { Lang } from "@/lib/i18n";

/** One frame on the horizontal track: the scroll-through video or a still of the live site. */
export type Frame = { kind: "video"; src: string; poster: string; alt: string } | { kind: "image"; src: string; alt: string };

export type ProjectText = {
  title: string;
  kicker: string;
  intro: string[];
  services: string[];
  stands: string;
  linkLabel: string;
  frames: Frame[];
};

export type ProjectPage = {
  slug: string;
  /** Lab project id, so the Lab case file can link here. */
  labId: string;
  url: string;
  host: string;
  /** Page tint and accent, taken from the client's own site. */
  bg: string;
  accent: string;
  next: string;
  text: Record<Lang, ProjectText>;
};

export const PROJECTS: ProjectPage[] = [
  {
    slug: "property-developer",
    labId: "homes",
    url: "https://adhomeshelder.com/",
    host: "adhomeshelder.com",
    bg: "#0D1117",
    accent: "#D8B66A",
    next: "family-dairy",
    text: {
      en: {
        title: "Property developer, Larnaca",
        kicker: "Website · Live",
        intro: [
          "A developer selling new apartments and houses around Larnaca needed buyers and investors to see what’s available, what’s being built and what’s already sold, without calling the sales office first.",
          "We built a bilingual home for every development: project pages, every unit with its status, an area guide and an enquiry route on every page. We still look after it as units sell.",
        ],
        services: ["Website design", "Development", "Unit availability", "Greek and English", "Care plan"],
        stands: "Live. Three developments listed so far, in Livadia, Kiti and Aradippou. Two are sold out.",
        linkLabel: "Visit live site",
        frames: [
          { kind: "video", src: "/work/prop.mp4", poster: "/work/prop-poster.jpg", alt: "Scrolling through the live homepage: Livadia Apartments, the company introduction and available apartments" },
          { kind: "image", src: "/work/prop-1.jpg", alt: "The top of the homepage: Livadia Apartments" },
          { kind: "image", src: "/work/prop-2.jpg", alt: "The company introduction and available apartments" },
          { kind: "image", src: "/work/prop-3.jpg", alt: "Projects and contact section at the end of the homepage" },
        ],
      },
      el: {
        title: "Κατασκευαστική, Λάρνακα",
        kicker: "Ιστοσελίδα · Σε λειτουργία",
        intro: [
          "Μια εταιρεία που πουλά νέα διαμερίσματα και κατοικίες γύρω από τη Λάρνακα ήθελε αγοραστές και επενδυτές να βλέπουν τι είναι διαθέσιμο, τι χτίζεται και τι έχει ήδη πωληθεί, χωρίς να τηλεφωνούν πρώτα στο γραφείο πωλήσεων.",
          "Φτιάξαμε ένα δίγλωσσο σπίτι για κάθε έργο: σελίδες έργων, κάθε μονάδα με την κατάστασή της, οδηγό περιοχής και φόρμα αιτήματος σε κάθε σελίδα. Τη φροντίζουμε ακόμα, καθώς πωλούνται μονάδες.",
        ],
        services: ["Σχεδιασμός ιστοσελίδας", "Ανάπτυξη", "Διαθεσιμότητα μονάδων", "Ελληνικά και αγγλικά", "Πακέτο φροντίδας"],
        stands: "Σε λειτουργία. Τρία έργα μέχρι στιγμής, στα Λιβάδια, στο Κίτι και στην Αραδίππου. Τα δύο έχουν πουληθεί ολόκληρα.",
        linkLabel: "Επισκεφθείτε τη σελίδα",
        frames: [
          { kind: "video", src: "/work/prop.mp4", poster: "/work/prop-poster.jpg", alt: "Κύλιση στη ζωντανή αρχική σελίδα: Livadia Apartments, η παρουσίαση της εταιρείας και διαθέσιμα διαμερίσματα" },
          { kind: "image", src: "/work/prop-1.jpg", alt: "Η κορυφή της αρχικής σελίδας: Livadia Apartments" },
          { kind: "image", src: "/work/prop-2.jpg", alt: "Η παρουσίαση της εταιρείας και διαθέσιμα διαμερίσματα" },
          { kind: "image", src: "/work/prop-3.jpg", alt: "Έργα και επικοινωνία στο τέλος της αρχικής σελίδας" },
        ],
      },
    },
  },
  {
    slug: "family-dairy",
    labId: "dairy",
    url: "https://gandikesesltd.com.cy/",
    host: "gandikesesltd.com.cy",
    bg: "#0A1526",
    accent: "#7DB7FF",
    next: "property-developer",
    text: {
      en: {
        title: "Family dairy, Limassol",
        kicker: "Website · Live",
        intro: [
          "A family dairy with PDO halloumi, international food-safety certifications and export customers had no website at all. Shops, restaurants and buyers abroad had nowhere to check the products, the certifications or who to contact.",
          "We photographed the range, wrote the product story and built the company’s first website: a bilingual catalogue of 18 products and a clear route for trade and export enquiries.",
        ],
        services: ["Website design", "Development", "Product catalogue", "Trade enquiry form", "Greek and English"],
        stands: "Live. The company’s first website, built so trade buyers in Cyprus and abroad can check products and certifications and get in touch in one place.",
        linkLabel: "Visit live site",
        frames: [
          { kind: "video", src: "/work/dairy.mp4", poster: "/work/dairy-poster.jpg", alt: "Scrolling through the live homepage in Greek: PDO halloumi, the family story since 1974 and the product range" },
          { kind: "image", src: "/work/dairy-1.jpg", alt: "The top of the homepage: PDO halloumi" },
          { kind: "image", src: "/work/dairy-2.jpg", alt: "The family story and the product range" },
          { kind: "image", src: "/work/dairy-3.jpg", alt: "Certifications and contact at the end of the homepage" },
        ],
      },
      el: {
        title: "Οικογενειακό τυροκομείο, Λεμεσός",
        kicker: "Ιστοσελίδα · Σε λειτουργία",
        intro: [
          "Μια οικογενειακή τυροκομία με χαλλούμι ΠΟΠ, διεθνείς πιστοποιήσεις ασφάλειας τροφίμων και πελάτες στο εξωτερικό δεν είχε καθόλου ιστοσελίδα. Καταστήματα, εστιατόρια και αγοραστές στο εξωτερικό δεν είχαν πού να δουν τα προϊόντα, τις πιστοποιήσεις ή με ποιον να μιλήσουν.",
          "Φωτογραφίσαμε τα προϊόντα, γράψαμε την ιστορία τους και φτιάξαμε την πρώτη ιστοσελίδα της εταιρείας: δίγλωσσο κατάλογο 18 προϊόντων και καθαρό δρόμο για αιτήματα χονδρικής και εξαγωγών.",
        ],
        services: ["Σχεδιασμός ιστοσελίδας", "Ανάπτυξη", "Κατάλογος προϊόντων", "Φόρμα χονδρικής", "Ελληνικά και αγγλικά"],
        stands: "Σε λειτουργία. Η πρώτη ιστοσελίδα της εταιρείας, ώστε οι επαγγελματίες αγοραστές στην Κύπρο και στο εξωτερικό να βλέπουν προϊόντα και πιστοποιήσεις και να επικοινωνούν από ένα σημείο.",
        linkLabel: "Επισκεφθείτε τη σελίδα",
        frames: [
          { kind: "video", src: "/work/dairy.mp4", poster: "/work/dairy-poster.jpg", alt: "Κύλιση στη ζωντανή αρχική σελίδα: χαλλούμι ΠΟΠ, η οικογενειακή ιστορία από το 1974 και τα προϊόντα" },
          { kind: "image", src: "/work/dairy-1.jpg", alt: "Η κορυφή της αρχικής σελίδας: χαλλούμι ΠΟΠ" },
          { kind: "image", src: "/work/dairy-2.jpg", alt: "Η ιστορία της οικογένειας και τα προϊόντα" },
          { kind: "image", src: "/work/dairy-3.jpg", alt: "Πιστοποιήσεις και επικοινωνία στο τέλος της αρχικής σελίδας" },
        ],
      },
    },
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;
export const projectPath = (slug: string) => `/work/${slug}`;
