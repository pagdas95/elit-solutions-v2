import { HomeV29 } from "@/components/v29/HomeV29";
import { Footer } from "@/components/SiteFooter";
import type { Lang } from "@/lib/i18n";

/** Homepage: the approved v29 design, in English or Greek. */
export function HomeView({ lang }: { lang: Lang }) {
  return (
    <>
      <HomeV29 lang={lang} />
      <Footer lang={lang} />
    </>
  );
}
