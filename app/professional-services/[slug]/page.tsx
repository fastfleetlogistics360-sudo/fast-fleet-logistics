import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { createAdminClient } from "@/lib/supabase/admin";
import { professionalServiceWhatsApp } from "@/lib/professional-services";
import { ProfessionalServiceProfileActions } from "@/components/professional-services/professional-service-profile-actions";

const siteUrl = "https://fastfleet.com.ng";
type Listing = { id: string; business_name: string; category: string; description: string; phone: string; whatsapp_number: string | null; service_area: string; business_address: string | null; website_url: string | null; starting_price_text: string | null; hours_text: string | null; image_urls: string[] | null };

async function getListing(slug: string): Promise<Listing | null> {
  const db = createAdminClient();
  if (!db) return null;
  const now = new Date().toISOString();
  const { data } = await db.from("professional_service_listings").select("id,business_name, category, description, phone, whatsapp_number, service_area, business_address, website_url, starting_price_text, hours_text, image_urls").eq("slug", slug).eq("status", "active").or(`paid_through_at.gt.${now},and(paid_through_at.is.null,trial_ends_at.gt.${now})`).maybeSingle();
  return data as Listing | null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getListing(slug);
  if (!listing) return { title: "Service not found" };
  const description = `${listing.business_name}: ${listing.description.slice(0, 145)}${listing.description.length > 145 ? "…" : ""}`;
  const image = listing.image_urls?.[0];
  return { title: `${listing.business_name} | FastServices`, description, alternates: { canonical: `/professional-services/${slug}` }, openGraph: { title: `${listing.business_name} | FastServices`, description, url: `/professional-services/${slug}`, type: "website", images: image ? [{ url: image, alt: listing.business_name }] : undefined }, twitter: { card: "summary_large_image", title: `${listing.business_name} | FastServices`, description, images: image ? [image] : undefined } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await getListing(slug);
  if (!data) notFound();
  const images = Array.isArray(data.image_urls) ? data.image_urls : [];
  const whatsapp = professionalServiceWhatsApp(data.whatsapp_number || data.phone, data.business_name);
  const schema = { "@context": "https://schema.org", "@type": "ProfessionalService", name: data.business_name, description: data.description, url: `${siteUrl}/professional-services/${slug}`, telephone: data.phone, image: images, priceRange: data.starting_price_text || undefined, serviceType: data.category, areaServed: { "@type": "Country", name: data.service_area || "Nigeria" }, address: data.business_address ? { "@type": "PostalAddress", streetAddress: data.business_address, addressCountry: "NG" } : undefined, sameAs: data.website_url ? [data.website_url] : undefined, provider: { "@type": "Organization", name: "Fast Fleets 360", url: siteUrl } };
  return <main className="section-wrap max-w-5xl py-7"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><Link href="/professional-services" className="text-sm font-black text-fleet-ember">← FastServices</Link><div className="mt-5 grid gap-6 lg:grid-cols-[1.1fr_.9fr]"><div>{images[0] ? <img src={images[0]} alt={`${data.business_name} service`} className="h-80 w-full rounded-[22px] object-cover" /> : null}<div className="mt-3 grid grid-cols-4 gap-2">{images.slice(1).map((image) => <img key={image} src={image} alt={`${data.business_name} service`} className="h-20 w-full rounded-xl object-cover" />)}</div></div><article className="rounded-[22px] border border-fleet-line bg-white p-5"><span className="text-xs font-black uppercase tracking-[.14em] text-fleet-ember">{data.category}</span><h1 className="mt-2 text-3xl font-black text-fleet-night">{data.business_name}</h1><p className="mt-4 whitespace-pre-wrap text-sm font-semibold leading-7 text-slate-600">{data.description}</p><div className="mt-5 space-y-2 text-sm font-bold text-slate-600"><p className="flex gap-2"><MapPin className="h-4 w-4 text-fleet-ember" />{data.service_area}{data.business_address ? ` · ${data.business_address}` : ""}</p>{data.starting_price_text ? <p>Pricing: {data.starting_price_text}</p> : null}{data.hours_text ? <p>Hours: {data.hours_text}</p> : null}</div><div className="mt-6 flex flex-wrap gap-2"><a href={`tel:${data.phone}`} className="inline-flex items-center gap-2 rounded-xl border border-fleet-line px-4 py-3 text-sm font-black"><Phone className="h-4 w-4" /> Call</a>{whatsapp ? <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-black text-white"><MessageCircle className="h-4 w-4" /> WhatsApp</a> : null}{data.website_url ? <a href={data.website_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-fleet-night px-4 py-3 text-sm font-black text-white">Visit website</a> : null}</div></article></div><ProfessionalServiceProfileActions listingId={data.id} whatsapp={whatsapp} /></main>;
}
