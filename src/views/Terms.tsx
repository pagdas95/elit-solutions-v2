import Link from "next/link";
import { LegalAddress, LegalName, LegalPage, type LegalSection } from "@/components/LegalPage";
import { site } from "@/lib/site";
import { lhref, type Lang, type T } from "@/lib/i18n";

export const TERMS_META: T<[string, string]> = {
  en: ["Terms of use", "The terms for using the ElIT Solutions website."],
  el: ["Όροι χρήσης", "Οι όροι για τη χρήση της ιστοσελίδας της ElIT Solutions."],
};

const c = site.contact;

const EN: LegalSection[] = [
  {
    id: "about",
    h: "About these terms",
    body: (
      <p>
        These terms cover your use of this website, which is run by ElIT Solutions (<LegalName lang="en" />,{" "}
        <LegalAddress lang="en" />, Cyprus). By using the site you accept them. If you don&apos;t agree, please don&apos;t use
        the site.
      </p>
    ),
  },
  {
    id: "info",
    h: "Information, not an offer",
    body: (
      <p>
        The site describes what we do. It is general information, not an offer to contract. Any project we take on
        is covered by a separate written proposal and agreement, which sets out the scope, timeline, price and
        ownership terms for that project.
      </p>
    ),
  },
  {
    id: "lab",
    h: "Lab work and demo content",
    body: (
      <p>
        Projects in the Lab carry a label (Concept, In development, Pilot, Live or Client) so you know what you are
        looking at. Concepts and demos use invented names and demo data. They are examples of our approach, not
        claims about real clients or results.
      </p>
    ),
  },
  {
    id: "ip",
    h: "Our content",
    body: (
      <p>
        The text, design, code and logo of this website belong to ElIT Solutions. You are welcome to view, share
        links to and print pages for your own reference. Please ask before copying or reusing them for anything
        else.
      </p>
    ),
  },
  {
    id: "links",
    h: "Links to other sites",
    body: (
      <p>
        We may link to other websites, such as WhatsApp. We are not responsible for their content or how they handle
        your data.
      </p>
    ),
  },
  {
    id: "liability",
    h: "Availability and liability",
    body: (
      <p>
        We work to keep the site accurate and available, but we provide it as it is and can&apos;t promise it will
        always be error-free or online. To the extent the law allows, we are not liable for losses arising from
        using the site. Nothing in these terms limits liability that cannot be limited by law, or your rights as a
        consumer.
      </p>
    ),
  },
  {
    id: "privacy",
    h: "Privacy",
    body: (
      <p>
        How we handle personal data is explained in our <Link href={lhref("en", "/privacy")}>privacy policy</Link>.
      </p>
    ),
  },
  {
    id: "law",
    h: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of the Republic of Cyprus, and the courts of Cyprus have jurisdiction.
        If you are a consumer living elsewhere in the EU, you keep the protection of your own country&apos;s
        mandatory laws.
      </p>
    ),
  },
  {
    id: "contact",
    h: "Contact",
    body: (
      <p>
        Questions about these terms: <a href={c.emailHref}>{c.email}</a> or <a href={c.phoneHref}>{c.phone}</a>.
      </p>
    ),
  },
];

const EL: LegalSection[] = [
  {
    id: "about",
    h: "Σχετικά με αυτούς τους όρους",
    body: (
      <p>
        Αυτοί οι όροι αφορούν τη χρήση αυτής της ιστοσελίδας, που ανήκει στην ElIT Solutions (<LegalName lang="el" />,{" "}
        <LegalAddress lang="el" />, Κύπρος). Χρησιμοποιώντας την ιστοσελίδα, τους αποδέχεστε. Αν δεν συμφωνείτε,
        παρακαλούμε μην τη χρησιμοποιείτε.
      </p>
    ),
  },
  {
    id: "info",
    h: "Πληροφορίες, όχι προσφορά",
    body: (
      <p>
        Η ιστοσελίδα περιγράφει τι κάνουμε. Είναι γενική πληροφόρηση, όχι πρόταση για σύναψη σύμβασης. Κάθε έργο που
        αναλαμβάνουμε καλύπτεται από ξεχωριστή γραπτή πρόταση και συμφωνία, που ορίζει το αντικείμενο, το
        χρονοδιάγραμμα, την τιμή και την κυριότητα για το συγκεκριμένο έργο.
      </p>
    ),
  },
  {
    id: "lab",
    h: "Έργα του Lab και περιεχόμενο επίδειξης",
    body: (
      <p>
        Τα έργα στο Lab έχουν ετικέτα (Ιδέα, Σε ανάπτυξη, Πιλοτικό, Σε λειτουργία ή Πελάτης), ώστε να ξέρετε τι
        βλέπετε. Οι ιδέες και οι επιδείξεις χρησιμοποιούν επινοημένα ονόματα και δεδομένα επίδειξης. Είναι
        παραδείγματα της προσέγγισής μας, όχι ισχυρισμοί για πραγματικούς πελάτες ή αποτελέσματα.
      </p>
    ),
  },
  {
    id: "ip",
    h: "Το περιεχόμενό μας",
    body: (
      <p>
        Τα κείμενα, ο σχεδιασμός, ο κώδικας και το λογότυπο αυτής της ιστοσελίδας ανήκουν στην ElIT Solutions.
        Μπορείτε ελεύθερα να τα βλέπετε, να μοιράζεστε συνδέσμους και να εκτυπώνετε σελίδες για δική σας χρήση.
        Για οποιαδήποτε άλλη αντιγραφή ή επαναχρησιμοποίηση, ρωτήστε μας πρώτα.
      </p>
    ),
  },
  {
    id: "links",
    h: "Σύνδεσμοι προς άλλες ιστοσελίδες",
    body: (
      <p>
        Μπορεί να έχουμε συνδέσμους προς άλλες ιστοσελίδες, όπως το WhatsApp. Δεν ευθυνόμαστε για το περιεχόμενό
        τους ούτε για τον τρόπο που χειρίζονται τα δεδομένα σας.
      </p>
    ),
  },
  {
    id: "liability",
    h: "Διαθεσιμότητα και ευθύνη",
    body: (
      <p>
        Φροντίζουμε η ιστοσελίδα να είναι ακριβής και διαθέσιμη, αλλά την παρέχουμε όπως είναι και δεν μπορούμε να
        εγγυηθούμε ότι θα είναι πάντα χωρίς λάθη ή σε λειτουργία. Στον βαθμό που επιτρέπει ο νόμος, δεν ευθυνόμαστε
        για ζημίες που προκύπτουν από τη χρήση της. Τίποτα σε αυτούς τους όρους δεν περιορίζει ευθύνη που δεν μπορεί
        να περιοριστεί από τον νόμο ούτε τα δικαιώματά σας ως καταναλωτή.
      </p>
    ),
  },
  {
    id: "privacy",
    h: "Απόρρητο",
    body: (
      <p>
        Το πώς χειριζόμαστε προσωπικά δεδομένα εξηγείται στην <Link href={lhref("el", "/privacy")}>πολιτική απορρήτου</Link> μας.
      </p>
    ),
  },
  {
    id: "law",
    h: "Εφαρμοστέο δίκαιο",
    body: (
      <p>
        Αυτοί οι όροι διέπονται από το δίκαιο της Κυπριακής Δημοκρατίας και αρμόδια είναι τα δικαστήρια της Κύπρου.
        Αν είστε καταναλωτής που ζει σε άλλη χώρα της ΕΕ, διατηρείτε την προστασία των αναγκαστικών διατάξεων της
        χώρας σας.
      </p>
    ),
  },
  {
    id: "contact",
    h: "Επικοινωνία",
    body: (
      <p>
        Ερωτήσεις για αυτούς τους όρους: <a href={c.emailHref}>{c.email}</a> ή <a href={c.phoneHref}>{c.phone}</a>.
      </p>
    ),
  },
];

const PAGE: T<{ eyebrow: string; l1: string; l2: string; intro: string; updated: string; sections: LegalSection[] }> = {
  en: {
    eyebrow: "Legal · Terms",
    l1: "Terms of use.",
    l2: "Short and fair.",
    intro: "The rules for using this website. Project work is covered by its own written agreement.",
    updated: "24 November 2026",
    sections: EN,
  },
  el: {
    eyebrow: "Νομικά · Όροι",
    l1: "Όροι χρήσης.",
    l2: "Σύντομοι και δίκαιοι.",
    intro: "Οι κανόνες για τη χρήση αυτής της ιστοσελίδας. Κάθε έργο καλύπτεται από τη δική του γραπτή συμφωνία.",
    updated: "2 Δεκεμβρίου 2026",
    sections: EL,
  },
};

export function TermsView({ lang }: { lang: Lang }) {
  const p = PAGE[lang];
  return (
    <LegalPage
      lang={lang}
      eyebrow={p.eyebrow}
      line1={p.l1}
      line2={p.l2}
      intro={<p className="m-0">{p.intro}</p>}
      updated={p.updated}
      sections={p.sections}
    />
  );
}
