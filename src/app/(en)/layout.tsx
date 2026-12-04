import { RootShell } from "@/components/RootShell";
import { rootMeta } from "@/lib/i18n";

export { viewport } from "@/components/RootShell";
export const metadata = rootMeta("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
