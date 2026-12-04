/**
 * Site-wide content. Empty strings are details still waiting on the owner
 * (see "Open items" in the project brief); the UI hides or flags them.
 */
export const site = {
  name: "ElIT Solutions",
  url: process.env.URL ?? "https://elit-solutions.netlify.app",
  description:
    "Websites, booking systems and automation for growing businesses in Cyprus. Built as one system, by one team that looks after it.",
  contact: {
    email: "pantelisa1995@gmail.com",
    emailHref: "mailto:pantelisa1995@gmail.com",
    phone: "+357 96 666087",
    phoneHref: "tel:+35796666087",
    whatsappHref: "https://wa.me/35796666087",
    /** Shown only when set. */
    city: "" as string,
    hours: "" as string,
  },
  /** Legal identity for Privacy and Terms. Placeholders render visibly until set. */
  legal: {
    name: "" as string, // e.g. registered business or sole-trader name
    address: "" as string,
  },
  /** Cookieless analytics (Umami). Set NEXT_PUBLIC_UMAMI_WEBSITE_ID in Netlify to turn on. */
  analytics: {
    provider: "Umami",
    websiteId: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ?? "",
    src: process.env.NEXT_PUBLIC_UMAMI_SRC ?? "https://cloud.umami.is/script.js",
  },
};

export type Faq = [question: string, answer: string];
