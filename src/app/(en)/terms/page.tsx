import type { Metadata } from "next";
import { TermsView, TERMS_META } from "@/views/Terms";
import { pageMeta } from "@/lib/i18n";

const [title, description] = TERMS_META.en;
export const metadata: Metadata = pageMeta("en", "/terms", title, description);

export default function Page() {
  return <TermsView lang="en" />;
}
