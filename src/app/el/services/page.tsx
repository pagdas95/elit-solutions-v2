import type { Metadata } from "next";
import { ServicesView, SERVICES_META } from "@/views/Services";
import { pageMeta } from "@/lib/i18n";

const [title, description] = SERVICES_META.el;
export const metadata: Metadata = pageMeta("el", "/services", title, description);

export default function Page() {
  return <ServicesView lang="el" />;
}
