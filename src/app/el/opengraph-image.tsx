import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "ElIT Solutions: λογισμικό, χτισμένο σε επίπεδα. Ιστοσελίδες, κρατήσεις και αυτοματισμοί στην Κύπρο.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ lang: "el", eyebrow: "ΙΣΤΟΣΕΛΙΔΕΣ · ΚΡΑΤΗΣΕΙΣ · ΑΥΤΟΜΑΤΙΣΜΟΙ", line1: "Λογισμικό,", line2: "χτισμένο σε επίπεδα." });
}
