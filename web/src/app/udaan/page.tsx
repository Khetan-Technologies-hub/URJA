import type { Metadata } from "next";
import { EraPage } from "@/components/era-page";

export const metadata: Metadata = {
  title: "UDAAN — The Transformation",
  description: "Follow the URJA schedule, live scores, and streams in UDAAN.",
};

export default function UdaanPage() {
  return <EraPage slug="udaan" />;
}
