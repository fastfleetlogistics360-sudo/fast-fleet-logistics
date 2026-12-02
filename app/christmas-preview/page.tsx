import type { Metadata } from "next";
import { ChristmasPreview } from "@/components/landing/christmas-preview";

export const metadata: Metadata = {
  title: "Christmas theme preview",
  description: "A private visual direction for Fast Fleets 360's holiday landing page.",
  robots: { index: false, follow: false }
};

export default function ChristmasPreviewPage() {
  return <ChristmasPreview />;
}
