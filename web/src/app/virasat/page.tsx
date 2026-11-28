import type { Metadata } from "next";
import { EraPage } from "@/components/era-page";

export const metadata: Metadata = {
  title: "VIRASAT — The Legacy",
  description: "Explore India's traditional sports, legends, and URJA's past editions.",
};

export default function VirasatPage() {
  return <EraPage slug="virasat" />;
}
