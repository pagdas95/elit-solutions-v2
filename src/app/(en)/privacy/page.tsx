import type { Metadata } from "next";
import { PrivacyView, PRIVACY_META } from "@/views/Privacy";
import { pageMeta } from "@/lib/i18n";

const [title, description] = PRIVACY_META.en;
export const metadata: Metadata = pageMeta("en", "/privacy", title, description);

export default function Page() {
  return <PrivacyView lang="en" />;
}
