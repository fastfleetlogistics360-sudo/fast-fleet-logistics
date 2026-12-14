import type { Metadata } from "next";
import { ProfessionalServicesDirectory } from "@/components/professional-services/professional-services-directory";
export const metadata: Metadata = { title: "Professional Services | Fast Fleets 360", description: "Find approved local professional services." };
export default function Page(){ return <ProfessionalServicesDirectory/>; }
