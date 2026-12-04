import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Το Lab της ElIT: τι χτίζουμε.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ lang: "el", eyebrow: "LAB · ΔΟΥΛΕΙΑ ΚΑΙ ΠΕΙΡΑΜΑΤΑ", line1: "Το Lab.", line2: "Τι χτίζουμε." });
}
