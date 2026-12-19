import type { Metadata } from "next";
import { ProfessionalServicesDirectory } from "@/components/professional-services/professional-services-directory";
export const metadata: Metadata = {
  title: "FastServices | Find Trusted Local Professionals in Nigeria",
  description: "Discover approved local professionals and businesses for home, business, beauty, technical, creative and other services across Nigeria.",
  keywords: ["professional services Nigeria", "local businesses Nigeria", "trusted professionals", "FastServices"],
  alternates: { canonical: "/professional-services" },
  openGraph: {
    title: "FastServices | Find Trusted Local Professionals",
    description: "Discover approved local professionals and businesses across Nigeria.",
    url: "/professional-services",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "FastServices | Find Trusted Local Professionals",
    description: "Discover approved local professionals and businesses across Nigeria."
  }
};
const directorySchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "FastServices",
  description: "A directory of approved local professionals and businesses across Nigeria.",
  url: "https://fastfleet.com.ng/professional-services",
  isPartOf: { "@type": "WebSite", name: "Fast Fleets 360", url: "https://fastfleet.com.ng" },
  about: ["Professional services", "Local businesses", "Nigeria"]
};
export default function Page(){ return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(directorySchema) }} /><ProfessionalServicesDirectory/></>; }
