import type { Metadata } from "next";
import { ContactView, CONTACT_META } from "@/views/Contact";
import { pageMeta } from "@/lib/i18n";

const [title, description] = CONTACT_META.en;
export const metadata: Metadata = pageMeta("en", "/contact", title, description);

export default function Page() {
  return <ContactView lang="en" />;
}
