import type { Metadata } from "next";
import { PrivacyView, PRIVACY_META } from "@/views/Privacy";
import { pageMeta } from "@/lib/i18n";

const [title, description] = PRIVACY_META.el;
export const metadata: Metadata = pageMeta("el", "/privacy", title, description);

export default function Page() {
  return <PrivacyView lang="el" />;
}
