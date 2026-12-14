import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProfessionalServiceJoin } from "@/components/professional-services/professional-service-join";
export default async function Page(){const client=await createClient();const {data:{user}}=await client.auth.getUser();if(!user)redirect("/auth?returnTo=/professional-services/join");return <ProfessionalServiceJoin/>;}
