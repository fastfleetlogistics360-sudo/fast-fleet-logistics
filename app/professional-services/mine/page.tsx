import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MyListings } from "@/components/professional-services/my-listings";
export const metadata: Metadata = { robots: { index: false, follow: false } };
export default async function Page(){const client=await createClient();const {data:{user}}=await client.auth.getUser();if(!user)redirect("/auth?returnTo=/professional-services/mine");return <MyListings/>}
