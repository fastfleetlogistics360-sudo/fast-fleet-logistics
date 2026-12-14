import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const selection = "id, owner_user_id, business_name, slug, category, description, phone, whatsapp_number, service_area, business_address, website_url, starting_price_text, hours_text, image_urls, status, trial_ends_at, paid_through_at, approved_at, rejection_reason, created_at, updated_at";
export async function GET() {
  const client = await createClient(); const { data: { user } } = await client.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const db = createAdminClient(); if (!db) return NextResponse.json({ error: "Professional Services is temporarily unavailable." }, { status: 503 });
  const { data, error } = await db.from("professional_service_listings").select(selection).eq("owner_user_id", user.id).order("created_at", { ascending: false }).limit(1).maybeSingle();
  if (error) return NextResponse.json({ error: "Could not load your listing." }, { status: 500 });
  return NextResponse.json({ listing: data || null });
}
