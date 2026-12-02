import type { Metadata } from "next";
import { site } from "./site";

/**
 * Two languages. English lives at the existing URLs (/services);
 * Greek lives under /el (/el/services). Strings sit next to the component
 * that uses them, as `{ en: …, el: … }`, picked with `lang`.
 */
export const LANGS = ["en", "el"] as const;
export type Lang = (typeof LANGS)[number];

export type T<V> = Record<Lang, V>;

/** Prefix an internal path for the language. Keeps #hashes; leaves bare #anchors alone. */
export function lhref(lang: Lang, path: string): string {
  if (lang === "en" || path.startsWith("#") || /^[a-z]+:/i.test(path)) return path;
  const [p, h] = path.split("#");
  const base = p === "/" || p === "" ? "/el" : `/el${p}`;
  return h ? `${base}#${h}` : base;
}

/** Map a current pathname to the same page in the other language. */
export function switchPath(pathname: string, to: Lang): string {
  const bare = pathname.replace(/^\/el(?=\/|$)/, "") || "/";
  return lhref(to, bare);
}

export const langFromPath = (pathname: string): Lang =>
  /^\/el(\/|$)/.test(pathname) ? "el" : "en";

const OG_LOCALE: T<string> = { en: "en_GB", el: "el_GR" };

/** hreflang alternates for a page path (English form, e.g. "/services"). */
export function alternates(lang: Lang, path: string): Metadata["alternates"] {
  return {
    canonical: lhref(lang, path),
    languages: { en: path, el: lhref("el", path), "x-default": path },
  };
}

/** Page metadata with matching Open Graph tags and language alternates. */
export function pageMeta(lang: Lang, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: alternates(lang, path),
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE[lang === "en" ? "el" : "en"],
      title: `${title} · ${site.name}`,
      description,
    },
  };
}

/** Site-wide metadata for each language's root layout. */
export function rootMeta(lang: Lang): Metadata {
  const indexable = process.env.ALLOW_INDEXING === "true" && process.env.CONTEXT === "production";
  const title = {
    en: "ElIT Solutions · Software, built in layers",
    el: "ElIT Solutions · Λογισμικό, χτισμένο σε επίπεδα",
  }[lang];
  const description = {
    en: site.description,
    el: "Ιστοσελίδες, συστήματα κρατήσεων και αυτοματισμοί για επιχειρήσεις που μεγαλώνουν στην Κύπρο. Ένα ενιαίο σύστημα, από μία ομάδα που το φροντίζει.",
  }[lang];
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: "%s · ElIT Solutions" },
    description,
    alternates: alternates(lang, "/"),
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE[lang === "en" ? "el" : "en"],
    },
    twitter: { card: "summary_large_image" },
    // Previews are never indexed. At launch, set ALLOW_INDEXING=true for production in Netlify.
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}
