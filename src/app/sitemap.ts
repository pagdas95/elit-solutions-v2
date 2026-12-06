import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { lhref } from "@/lib/i18n";

const PATHS = ["/", "/services", "/work", "/work/property-developer", "/work/family-dairy", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((p) => {
    const en = `${site.url}${p === "/" ? "" : p}`;
    const el = `${site.url}${lhref("el", p)}`;
    const alternates = { languages: { en, el } };
    const priority = p === "/" ? 1 : 0.7;
    return [
      { url: en, changeFrequency: "monthly" as const, priority, alternates },
      { url: el, changeFrequency: "monthly" as const, priority, alternates },
    ];
  });
}
