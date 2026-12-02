import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";
import { NotFoundView } from "@/views/NotFound";

export const metadata: Metadata = {
  title: "404 · Page not found · ElIT Solutions",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <NotFoundView />
    </RootShell>
  );
}
