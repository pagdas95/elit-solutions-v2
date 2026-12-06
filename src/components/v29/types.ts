/** Shared props for the v29 homepage sections. */
export type Vals = Record<string, string>;
export type Tx = (en: string) => string;
export type Flags = {
  /** Prices, the estimator and care plans. Off until the owner confirms the numbers. */
  pricing: boolean;
  lang: "en" | "el";
  email: string;
  emailHref: string;
};
export type SectionProps = { v: Vals; tx: Tx; flags: Flags };
