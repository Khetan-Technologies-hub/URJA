import type { Metadata } from "next";
import { EraPage } from "@/components/era-page";

export const metadata: Metadata = {
  title: "VIJAY — The Future",
  description: "Discover predictions, points, leaderboards, and rewards in VIJAY.",
};

export default function VijayPage() {
  return <EraPage slug="vijay" />;
}
