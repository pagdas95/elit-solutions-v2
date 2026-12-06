import type { Metadata } from "next";
import { LabView, LAB_META } from "@/views/Lab";
import { pageMeta } from "@/lib/i18n";

const [title, description] = LAB_META.en;
export const metadata: Metadata = pageMeta("en", "/work", title, description);

export default function Page() {
  return <LabView lang="en" />;
}
