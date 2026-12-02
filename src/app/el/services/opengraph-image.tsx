import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Υπηρεσίες ElIT Solutions: τέσσερα επίπεδα, μία ομάδα.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ lang: "el", eyebrow: "ΥΠΗΡΕΣΙΕΣ · L1 ΕΩΣ L3 + ΘΕΜΕΛΙΑ", line1: "Τέσσερα επίπεδα.", line2: "Μία ομάδα." });
}
