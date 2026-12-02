import { RootShell } from "@/components/RootShell";
import { rootMeta } from "@/lib/i18n";
import { firaMonoGreek, firaXCGreek, interGreek } from "@/app/fonts";

const greekFonts = [firaXCGreek, interGreek, firaMonoGreek].map((f) => f.variable).join(" ");

export { viewport } from "@/components/RootShell";
export const metadata = rootMeta("el");

export default function GreekLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="el" fontClass={greekFonts}>{children}</RootShell>;
}
