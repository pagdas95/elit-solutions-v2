import Link from "next/link";
import { LegalAddress, LegalName, LegalPage, type LegalSection } from "@/components/LegalPage";
import { site } from "@/lib/site";
import { lhref, type Lang, type T } from "@/lib/i18n";

export const PRIVACY_META: T<[string, string]> = {
  en: ["Privacy policy", "How ElIT Solutions collects, uses and protects personal data under the GDPR."],
  el: ["Πολιτική απορρήτου", "Πώς η ElIT Solutions συλλέγει, χρησιμοποιεί και προστατεύει προσωπικά δεδομένα σύμφωνα με τον GDPR."],
};

const c = site.contact;

const EN: LegalSection[] = [
  {
    id: "who",
    h: "Who we are",
    body: (
      <>
        <p>
          This website is run by ElIT Solutions (<LegalName lang="en" />, <LegalAddress lang="en" />, Cyprus). We are the{" "}
          <strong>controller</strong> of the personal data described here, which means we decide how and why it is
          used.
        </p>
        <p>
          Questions about your data: email <a href={c.emailHref}>{c.email}</a> or call{" "}
          <a href={c.phoneHref}>{c.phone}</a>.
        </p>
      </>
    ),
  },
  {
    id: "collect",
    h: "What we collect",
    body: (
      <>
        <p>We only collect what you send us, plus the minimum needed to run the site:</p>
        <ul>
          <li>
            <strong>Enquiry forms:</strong> your name and email, and if you choose to give them, your company, the
            services you are interested in, when you would like to start and your message.
          </li>
          <li>
            <strong>Messages you send us directly</strong> by email, WhatsApp or phone, and anything you share in a
            call.
          </li>
          <li>
            <strong>Technical data:</strong> our hosting provider records standard server logs (such as IP address,
            browser type and the page requested) to deliver the site and keep it secure.
          </li>
          <li>
            <strong>Visit statistics:</strong> if analytics is switched on, we count visits with {site.analytics.provider},
            which works without cookies and does not identify you personally. We see totals such as page views,
            referring sites and countries, not individual people.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "why",
    h: "Why we use it, and on what legal basis",
    body: (
      <ul>
        <li>
          <strong>To reply to your enquiry and prepare a proposal or quote.</strong> This is a step you ask for before
          a possible contract (GDPR Article 6(1)(b)).
        </li>
        <li>
          <strong>To deliver a project</strong> if we agree to work together (Article 6(1)(b)), and to keep invoices and
          records that the law requires (Article 6(1)(c)).
        </li>
        <li>
          <strong>To keep the site secure and understand how it is used</strong> in aggregate. This is our legitimate
          interest in running a working, safe website (Article 6(1)(f)).
        </li>
      </ul>
    ),
  },
  {
    id: "cookies",
    h: "Cookies",
    body: (
      <p>
        This site does not use cookies for analytics or advertising, so there is no cookie banner. If that changes,
        we will update this page and ask for your consent first.
      </p>
    ),
  },
  {
    id: "share",
    h: "Who we share it with",
    body: (
      <>
        <p>We never sell your data. We use a small number of providers who process it for us:</p>
        <ul>
          <li>
            <strong>Netlify</strong>: hosts this website and receives form submissions.
          </li>
          <li>
            <strong>Google (Gmail)</strong>: our email provider, where enquiries and replies are stored.
          </li>
          <li>
            <strong>WhatsApp (Meta)</strong>: only if you choose to contact us on WhatsApp.
          </li>
          <li>
            <strong>{site.analytics.provider}</strong>: cookieless visit statistics, when switched on.
          </li>
        </ul>
        <p>
          Some of these providers are based outside the European Economic Area. Where data leaves the EEA, it is
          protected by safeguards the GDPR recognises, such as the EU–US Data Privacy Framework or the European
          Commission&apos;s Standard Contractual Clauses.
        </p>
      </>
    ),
  },
  {
    id: "keep",
    h: "How long we keep it",
    body: (
      <ul>
        <li>
          <strong>Enquiries that don&apos;t lead to a project:</strong> deleted within 12 months of our last contact.
        </li>
        <li>
          <strong>Client records and invoices:</strong> for as long as Cyprus tax and accounting law requires.
        </li>
        <li>
          <strong>Server logs:</strong> kept by our hosting provider for a short period under its own retention
          policy.
        </li>
      </ul>
    ),
  },
  {
    id: "rights",
    h: "Your rights",
    body: (
      <>
        <p>Under the GDPR you can ask us to:</p>
        <ul>
          <li>give you a copy of the data we hold about you;</li>
          <li>correct it, or delete it;</li>
          <li>limit how we use it, or object to our use of it;</li>
          <li>send it to you or another provider in a common format.</li>
        </ul>
        <p>
          Email <a href={c.emailHref}>{c.email}</a> and we will reply within one month. If you are unhappy with how
          we handle your data, you can complain to the Office of the Commissioner for Personal Data Protection in
          Cyprus (
          <a href="https://www.dataprotection.gov.cy" target="_blank" rel="noopener noreferrer">
            dataprotection.gov.cy
          </a>
          ).
        </p>
      </>
    ),
  },
  {
    id: "changes",
    h: "Changes to this policy",
    body: (
      <p>
        If we change how we use personal data, we will update this page and the date at the top. See also our{" "}
        <Link href={lhref("en", "/terms")}>terms of use</Link>.
      </p>
    ),
  },
];

const EL: LegalSection[] = [
  {
    id: "who",
    h: "Ποιοι είμαστε",
    body: (
      <>
        <p>
          Αυτή η ιστοσελίδα ανήκει στην ElIT Solutions (<LegalName lang="el" />, <LegalAddress lang="el" />, Κύπρος).
          Είμαστε ο <strong>υπεύθυνος επεξεργασίας</strong> των προσωπικών δεδομένων που περιγράφονται εδώ, δηλαδή
          αποφασίζουμε πώς και γιατί χρησιμοποιούνται.
        </p>
        <p>
          Ερωτήσεις για τα δεδομένα σας: στείλτε email στο <a href={c.emailHref}>{c.email}</a> ή καλέστε στο{" "}
          <a href={c.phoneHref}>{c.phone}</a>.
        </p>
      </>
    ),
  },
  {
    id: "collect",
    h: "Τι συλλέγουμε",
    body: (
      <>
        <p>Συλλέγουμε μόνο ό,τι μας στέλνετε, συν τα ελάχιστα που χρειάζονται για να λειτουργεί η ιστοσελίδα:</p>
        <ul>
          <li>
            <strong>Φόρμες επικοινωνίας:</strong> το όνομα και το email σας και, αν επιλέξετε να τα δώσετε, την
            επιχείρησή σας, τις υπηρεσίες που σας ενδιαφέρουν, πότε θέλετε να ξεκινήσετε και το μήνυμά σας.
          </li>
          <li>
            <strong>Μηνύματα που μας στέλνετε απευθείας</strong> με email, WhatsApp ή τηλέφωνο, και ό,τι μοιραστείτε σε
            μια κλήση.
          </li>
          <li>
            <strong>Τεχνικά δεδομένα:</strong> ο πάροχος φιλοξενίας μας καταγράφει τυπικά αρχεία καταγραφής (όπως
            διεύθυνση IP, τύπο browser και σελίδα που ζητήθηκε) για να λειτουργεί η ιστοσελίδα με ασφάλεια.
          </li>
          <li>
            <strong>Στατιστικά επισκέψεων:</strong> αν είναι ενεργά, μετράμε τις επισκέψεις με το{" "}
            {site.analytics.provider}, που λειτουργεί χωρίς cookies και δεν σας αναγνωρίζει προσωπικά. Βλέπουμε
            συνολικά νούμερα, όπως προβολές σελίδων, ιστοσελίδες από τις οποίες ήρθαν οι επισκέπτες και χώρες, όχι
            μεμονωμένα άτομα.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "why",
    h: "Γιατί τα χρησιμοποιούμε και με ποια νομική βάση",
    body: (
      <ul>
        <li>
          <strong>Για να απαντήσουμε στο αίτημά σας και να ετοιμάσουμε πρόταση ή προσφορά.</strong> Είναι ένα βήμα που
          ζητάτε εσείς πριν από μια πιθανή σύμβαση (άρθρο 6(1)(β) GDPR).
        </li>
        <li>
          <strong>Για να υλοποιήσουμε ένα έργο</strong> αν συμφωνήσουμε να συνεργαστούμε (άρθρο 6(1)(β)), και για να
          κρατάμε τιμολόγια και αρχεία που απαιτεί ο νόμος (άρθρο 6(1)(γ)).
        </li>
        <li>
          <strong>Για να κρατάμε την ιστοσελίδα ασφαλή και να καταλαβαίνουμε πώς χρησιμοποιείται</strong> συνολικά.
          Αυτό είναι έννομο συμφέρον μας να λειτουργούμε μια ιστοσελίδα που δουλεύει σωστά και με ασφάλεια (άρθρο
          6(1)(στ)).
        </li>
      </ul>
    ),
  },
  {
    id: "cookies",
    h: "Cookies",
    body: (
      <p>
        Αυτή η ιστοσελίδα δεν χρησιμοποιεί cookies για στατιστικά ή διαφήμιση, γι’ αυτό δεν υπάρχει μήνυμα για
        cookies. Αν αυτό αλλάξει, θα ενημερώσουμε αυτή τη σελίδα και θα ζητήσουμε πρώτα τη συγκατάθεσή σας.
      </p>
    ),
  },
  {
    id: "share",
    h: "Με ποιους τα μοιραζόμαστε",
    body: (
      <>
        <p>Δεν πουλάμε ποτέ τα δεδομένα σας. Χρησιμοποιούμε λίγους παρόχους που τα επεξεργάζονται για εμάς:</p>
        <ul>
          <li>
            <strong>Netlify</strong>: φιλοξενεί την ιστοσελίδα και λαμβάνει τις φόρμες.
          </li>
          <li>
            <strong>Google (Gmail)</strong>: ο πάροχος email μας, όπου αποθηκεύονται τα αιτήματα και οι απαντήσεις.
          </li>
          <li>
            <strong>WhatsApp (Meta)</strong>: μόνο αν επιλέξετε να επικοινωνήσετε μαζί μας μέσω WhatsApp.
          </li>
          <li>
            <strong>{site.analytics.provider}</strong>: στατιστικά επισκέψεων χωρίς cookies, όταν είναι ενεργά.
          </li>
        </ul>
        <p>
          Ορισμένοι από αυτούς τους παρόχους βρίσκονται εκτός του Ευρωπαϊκού Οικονομικού Χώρου. Όταν δεδομένα φεύγουν
          από τον ΕΟΧ, προστατεύονται με εγγυήσεις που αναγνωρίζει ο GDPR, όπως το Πλαίσιο Προστασίας Δεδομένων ΕΕ–ΗΠΑ
          ή τις Τυποποιημένες Συμβατικές Ρήτρες της Ευρωπαϊκής Επιτροπής.
        </p>
      </>
    ),
  },
  {
    id: "keep",
    h: "Πόσο καιρό τα κρατάμε",
    body: (
      <ul>
        <li>
          <strong>Αιτήματα που δεν καταλήγουν σε έργο:</strong> διαγράφονται μέσα σε 12 μήνες από την τελευταία
          επικοινωνία μας.
        </li>
        <li>
          <strong>Αρχεία πελατών και τιμολόγια:</strong> όσο καιρό απαιτεί η κυπριακή φορολογική και λογιστική
          νομοθεσία.
        </li>
        <li>
          <strong>Αρχεία καταγραφής διακομιστή:</strong> τα κρατά ο πάροχος φιλοξενίας για σύντομο διάστημα, σύμφωνα
          με τη δική του πολιτική.
        </li>
      </ul>
    ),
  },
  {
    id: "rights",
    h: "Τα δικαιώματά σας",
    body: (
      <>
        <p>Σύμφωνα με τον GDPR μπορείτε να μας ζητήσετε:</p>
        <ul>
          <li>αντίγραφο των δεδομένων που έχουμε για εσάς·</li>
          <li>διόρθωση ή διαγραφή τους·</li>
          <li>περιορισμό της χρήσης τους ή να αντιταχθείτε σε αυτή·</li>
          <li>να τα στείλουμε σε εσάς ή σε άλλο πάροχο σε κοινή μορφή.</li>
        </ul>
        <p>
          Στείλτε email στο <a href={c.emailHref}>{c.email}</a> και θα απαντήσουμε μέσα σε έναν μήνα. Αν δεν είστε
          ικανοποιημένοι με τον τρόπο που χειριζόμαστε τα δεδομένα σας, μπορείτε να υποβάλετε παράπονο στο Γραφείο του
          Επιτρόπου Προστασίας Δεδομένων Προσωπικού Χαρακτήρα στην Κύπρο (
          <a href="https://www.dataprotection.gov.cy" target="_blank" rel="noopener noreferrer">
            dataprotection.gov.cy
          </a>
          ).
        </p>
      </>
    ),
  },
  {
    id: "changes",
    h: "Αλλαγές σε αυτή την πολιτική",
    body: (
      <p>
        Αν αλλάξουμε τον τρόπο που χρησιμοποιούμε προσωπικά δεδομένα, θα ενημερώσουμε αυτή τη σελίδα και την
        ημερομηνία στην κορυφή. Δείτε επίσης τους <Link href={lhref("el", "/terms")}>όρους χρήσης</Link>.
      </p>
    ),
  },
];

const PAGE: T<{ eyebrow: string; l1: string; l2: string; intro: string; updated: string; sections: LegalSection[] }> = {
  en: {
    eyebrow: "Legal · Privacy",
    l1: "Privacy.",
    l2: "In plain English.",
    intro: "We collect as little as possible, use it only to reply to you and do the work you ask for, and never sell it. The details are below.",
    updated: "24 November 2026",
    sections: EN,
  },
  el: {
    eyebrow: "Νομικά · Απόρρητο",
    l1: "Απόρρητο.",
    l2: "Με απλά λόγια.",
    intro: "Συλλέγουμε όσο το δυνατόν λιγότερα, τα χρησιμοποιούμε μόνο για να σας απαντήσουμε και να κάνουμε τη δουλειά που μας ζητάτε, και δεν τα πουλάμε ποτέ. Οι λεπτομέρειες ακολουθούν.",
    updated: "2 Δεκεμβρίου 2026",
    sections: EL,
  },
};

export function PrivacyView({ lang }: { lang: Lang }) {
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
