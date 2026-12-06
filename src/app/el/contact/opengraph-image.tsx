import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Επικοινωνία με την ElIT Solutions: πείτε μας τι σας καθυστερεί.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ lang: "el", eyebrow: "ΕΠΙΚΟΙΝΩΝΙΑ · ΑΠΑΝΤΗΣΗ ΣΕ ΜΙΑ ΕΡΓΑΣΙΜΗ ΜΕΡΑ", line1: "Πείτε μας τι", line2: "σας καθυστερεί." });
}
