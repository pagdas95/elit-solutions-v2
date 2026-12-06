import type { Metadata } from "next";
import { LabView, LAB_META } from "@/views/Lab";
import { pageMeta } from "@/lib/i18n";

const [title, description] = LAB_META.el;
export const metadata: Metadata = pageMeta("el", "/work", title, description);

export default function Page() {
  return <LabView lang="el" />;
}
