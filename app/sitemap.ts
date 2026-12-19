import type { MetadataRoute } from "next";
import { buildShoppingCategoryGroups, defaultShoppingMalls, shoppingCategoryPath, shoppingVendorAdvertPath, shoppingVendorCategoryPath } from "@/lib/mall-menu";
import { defaultRestaurantKitchens } from "@/lib/restaurant-menu";
import { createAdminClient } from "@/lib/supabase/admin";

type SitemapEntry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const publicRoutes: SitemapEntry[] = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/main", changeFrequency: "daily", priority: 0.95 },
  { path: "/book", changeFrequency: "daily", priority: 0.95 },
  { path: "/track", changeFrequency: "daily", priority: 0.9 },
  { path: "/restaurants", changeFrequency: "daily", priority: 0.9 },
  { path: "/shopping", changeFrequency: "daily", priority: 0.9 },
  { path: "/fast-errands", changeFrequency: "daily", priority: 0.86 },
  { path: "/heavy-logistics", changeFrequency: "weekly", priority: 0.88 },
  { path: "/storage-facility", changeFrequency: "weekly", priority: 0.84 },
  { path: "/vendor-dispatch-software", changeFrequency: "weekly", priority: 0.82 },
  { path: "/book-first-pay-after-acceptance", changeFrequency: "weekly", priority: 0.88 },
  { path: "/pickup-orders", changeFrequency: "weekly", priority: 0.86 },
  { path: "/fastconfirm", changeFrequency: "weekly", priority: 0.86 },
  { path: "/campus-coordinators", changeFrequency: "monthly", priority: 0.72 },
  { path: "/services", changeFrequency: "weekly", priority: 0.85 },
  { path: "/professional-services", changeFrequency: "daily", priority: 0.88 },
  { path: "/locations/oyo-state", changeFrequency: "weekly", priority: 0.84 },
  { path: "/locations/lagos-state", changeFrequency: "weekly", priority: 0.88 },
  { path: "/locations/ogun-state", changeFrequency: "weekly", priority: 0.84 },
  { path: "/how-it-works", changeFrequency: "weekly", priority: 0.85 },
  { path: "/refer-and-win", changeFrequency: "weekly", priority: 0.82 },
  { path: "/rider/onboarding", changeFrequency: "weekly", priority: 0.82 },
  { path: "/cyclist", changeFrequency: "weekly", priority: 0.82 },
  { path: "/business/register", changeFrequency: "weekly", priority: 0.82 },
  { path: "/marketplace/listing", changeFrequency: "weekly", priority: 0.76 },
  { path: "/support", changeFrequency: "weekly", priority: 0.72 },
  { path: "/download", changeFrequency: "weekly", priority: 0.8 },
  { path: "/updates", changeFrequency: "weekly", priority: 0.7 },
  { path: "/updates/fast-fleets-360-now-live", changeFrequency: "monthly", priority: 0.78 },
  { path: "/partners/kwara-media-fashion-week", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.68 },
  { path: "/founder", changeFrequency: "monthly", priority: 0.67 },
  { path: "/privacy", changeFrequency: "monthly", priority: 0.5 },
  { path: "/terms", changeFrequency: "monthly", priority: 0.5 },
  { path: "/cookies", changeFrequency: "yearly", priority: 0.35 },
  { path: "/ndpr", changeFrequency: "yearly", priority: 0.35 }
];

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://fastfleet.com.ng";
  const now = new Date();
  const kitchenRoutes: SitemapEntry[] = defaultRestaurantKitchens.map((kitchen) => ({
    path: `/restaurants/${kitchen.id}`,
    changeFrequency: "weekly",
    priority: 0.72
  }));
  const shoppingGroups = buildShoppingCategoryGroups(defaultShoppingMalls);
  const shoppingCategoryRoutes: SitemapEntry[] = shoppingGroups.map((group) => ({
    path: shoppingCategoryPath(group.category),
    changeFrequency: "daily",
    priority: 0.82
  }));
  const shoppingVendorRoutes: SitemapEntry[] = shoppingGroups.flatMap((group) =>
    group.vendors.flatMap(({ store }) => [
      {
        path: shoppingVendorCategoryPath(store),
        changeFrequency: "daily" as const,
        priority: 0.74
      },
      {
        path: shoppingVendorAdvertPath(store),
        changeFrequency: "daily" as const,
        priority: 0.74
      }
    ])
  );
  const db = createAdminClient();
  const nowIso = now.toISOString();
  const { data: listings } = db
    ? await db
        .from("professional_service_listings")
        .select("slug,updated_at")
        .eq("status", "active")
        .or(`paid_through_at.gt.${nowIso},and(paid_through_at.is.null,trial_ends_at.gt.${nowIso})`)
    : { data: [] };
  const professionalServiceRoutes: SitemapEntry[] = (listings || []).map((listing) => ({
    path: `/professional-services/${listing.slug}`,
    changeFrequency: "weekly",
    priority: 0.7
  }));

  return [...publicRoutes, ...shoppingCategoryRoutes, ...shoppingVendorRoutes, ...kitchenRoutes, ...professionalServiceRoutes].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: route.path.startsWith("/professional-services/")
      ? listings?.find((listing) => `/professional-services/${listing.slug}` === route.path)?.updated_at || now
      : now,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));
}
