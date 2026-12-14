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
  if (!data) return NextResponse.json({ listing: null, metrics: { seen: 0, servicesViewed: 0, contacted: 0 } });
  const { data: events } = await db.from("professional_service_events").select("event_type").eq("listing_id", data.id);
  const metrics = (events || []).reduce((value, event: { event_type?: string | null }) => ({ ...value, seen: value.seen + (event.event_type === "listing_opened" ? 1 : 0), servicesViewed: value.servicesViewed + (event.event_type === "service_viewed" ? 1 : 0), contacted: value.contacted + (event.event_type === "whatsapp_contacted" ? 1 : 0) }), { seen: 0, servicesViewed: 0, contacted: 0 });
  return NextResponse.json({ listing: data, metrics });
}
