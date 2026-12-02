import type { Metadata } from "next";
import { ChristmasHubPreview } from "@/components/hub/christmas-hub-preview";

export const metadata: Metadata = {
  title: "Christmas hub preview",
  robots: { index: false, follow: false }
};

export default function ChristmasHubPreviewPage() {
  return <ChristmasHubPreview />;
}
