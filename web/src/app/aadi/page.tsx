import type { Metadata } from "next";
import { EraPage } from "@/components/era-page";

export const metadata: Metadata = {
  title: "AADI — The Origin",
  description: "Discover the roots of India's sporting journey in AADI, the origin.",
};

export default function AadiPage() {
  return <EraPage slug="aadi" />;
}
