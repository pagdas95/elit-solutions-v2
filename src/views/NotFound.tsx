import Link from "next/link";
import { SimplePage } from "@/components/SimplePage";
import { Arrow } from "@/components/icons";

/** One 404 for both languages: English first, with a Greek line and link. */
export function NotFoundView() {
  return (
    <SimplePage lang="en" eyebrow="404 · PAGE NOT FOUND · ΔΕΝ ΒΡΕΘΗΚΕ" line1="Missing layer." line2="This page isn't here.">
      <p className="m-0">The link may be old, or the page has moved.</p>
      <p className="m-0" lang="el">
        Η σελίδα δεν βρέθηκε. Ο σύνδεσμος μπορεί να είναι παλιός ή η σελίδα να έχει μετακινηθεί.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link href="/" className="el-btn inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-accent px-6 text-base font-semibold text-midnight">
          Back to home <Arrow />
        </Link>
        <Link href="/el" lang="el" hrefLang="el" className="el-btn-dark inline-flex min-h-[52px] items-center rounded-full border border-line2 px-6 text-base font-semibold text-ice">
          Αρχική σελίδα
        </Link>
        <Link href="/contact" className="el-btn-dark inline-flex min-h-[52px] items-center rounded-full border border-line2 px-6 text-base font-semibold text-ice">
          Contact us
        </Link>
      </div>
    </SimplePage>
  );
}
