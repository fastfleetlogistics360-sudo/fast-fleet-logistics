import { redirect } from "next/navigation";
import { requireAdminSession } from "@/app/api/admin/_auth";
import { ProfessionalServicesAdmin } from "@/components/admin/professional-services-admin";
export default async function Page(){if(!(await requireAdminSession()))redirect("/admin");return <ProfessionalServicesAdmin/>;}
