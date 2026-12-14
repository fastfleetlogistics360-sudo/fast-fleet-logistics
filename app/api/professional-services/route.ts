import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { enforceRateLimit, rateLimitPolicies } from "@/lib/rate-limit";
import { PROFESSIONAL_SERVICE_CATEGORIES, PROFESSIONAL_SERVICE_TRIAL_DAYS, professionalServiceSlug } from "@/lib/professional-services";

const selection = "id, owner_user_id, business_name, slug, category, description, phone, whatsapp_number, service_area, business_address, website_url, starting_price_text, hours_text, image_urls, status, trial_ends_at, paid_through_at, approved_at, rejection_reason, created_at, updated_at";

export async function GET(request: Request) {
  const db = createAdminClient();
  if (!db) return NextResponse.json({ error: "Professional Services is temporarily unavailable." }, { status: 503 });
  const url = new URL(request.url);
  const category = clean(url.searchParams.get("category"), 90);
  const query = clean(url.searchParams.get("q"), 80);
  const now = new Date().toISOString();
  let requestQuery = db.from("professional_service_listings").select(selection).eq("status", "active").or(`paid_through_at.gt.${now},and(paid_through_at.is.null,trial_ends_at.gt.${now})`).order("created_at", { ascending: false }).limit(100);
  if (category) requestQuery = requestQuery.eq("category", category);
  if (query) requestQuery = requestQuery.or(`business_name.ilike.%${escapeLike(query)}%,description.ilike.%${escapeLike(query)}%,service_area.ilike.%${escapeLike(query)}%`);
  const { data, error } = await requestQuery;
  if (error) return NextResponse.json({ error: "Could not load professional services." }, { status: 500 });
  return NextResponse.json({ listings: data || [], categories: PROFESSIONAL_SERVICE_CATEGORIES });
}

export async function POST(request: Request) {
  const client = await createClient();
  const { data: { user } } = await client.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in to list your service." }, { status: 401 });
  const limited = await enforceRateLimit(request, { ...rateLimitPolicies.marketplaceProductWrite, name: "professional-services:submit" });
  if (limited) return limited;
  const db = createAdminClient();
  if (!db) return NextResponse.json({ error: "Professional Services is temporarily unavailable." }, { status: 503 });
  const { data: business } = await db.from("business_profiles").select("id, registration_status").eq("user_id", user.id).maybeSingle<{ id: string; registration_status?: string | null }>();
  if (!business?.id || business.registration_status !== "active") return NextResponse.json({ error: "An approved registered business is required before listing a professional service." }, { status: 403 });
  const body = await request.json().catch(() => ({})) as Record<string, unknown>;
  const businessName = clean(body.businessName, 140);
  const category = clean(body.category, 90);
  const description = clean(body.description, 2000);
  const phone = clean(body.phone, 40);
  const serviceArea = clean(body.serviceArea, 160);
  const imageUrls = Array.isArray(body.imageUrls) ? body.imageUrls.map((item) => clean(item, 700)).filter((item) => /^https:\/\//.test(item)).slice(0, 5) : [];
  if (businessName.length < 2 || !PROFESSIONAL_SERVICE_CATEGORIES.includes(category as typeof PROFESSIONAL_SERVICE_CATEGORIES[number]) || description.length < 30 || phone.replace(/\D/g, "").length < 7 || serviceArea.length < 2 || !imageUrls.length) {
    return NextResponse.json({ error: "Add your business name, category, service description, phone, service area, and at least one image." }, { status: 400 });
  }
  const slug = `${professionalServiceSlug(businessName)}-${Math.random().toString(36).slice(2, 8)}`;
  const { data, error } = await db.from("professional_service_listings").insert({
    owner_user_id: user.id, business_name: businessName, slug, category, description, phone, whatsapp_number: clean(body.whatsappNumber, 40) || null,
    service_area: serviceArea, business_address: clean(body.businessAddress, 300) || null, website_url: website(body.websiteUrl),
    starting_price_text: clean(body.startingPriceText, 100) || null, hours_text: clean(body.hoursText, 140) || null, image_urls: imageUrls,
    status: "pending_review", trial_ends_at: new Date(Date.now() + PROFESSIONAL_SERVICE_TRIAL_DAYS * 86400000).toISOString()
  }).select(selection).single();
  if (error) return NextResponse.json({ error: error.code === "23505" ? "You already have a professional-service listing." : "Could not submit your listing." }, { status: 400 });
  await db.from("notifications").insert({ user_id: user.id, title: "Professional service submitted", body: "Your listing is under review. Your 30-day free period starts when it is approved.", type: "professional_service_submitted", channel: "in_app", metadata: { listing_id: data.id } });
  return NextResponse.json({ listing: data }, { status: 201 });
}

function clean(value: unknown, max: number) { return String(value || "").trim().slice(0, max); }
function website(value: unknown) { const candidate = clean(value, 300); try { const url = new URL(candidate); return ["http:", "https:"].includes(url.protocol) ? url.toString() : null; } catch { return null; } }
function escapeLike(value: string) { return value.replace(/[,%_()]/g, " "); }
