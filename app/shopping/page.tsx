import type { Metadata } from "next";
import { ShoppingCategorySelection } from "@/components/marketplace/shopping-marketplace";
import { loadPublicShoppingMalls } from "@/lib/public-content";
import { loadMarketplaceCustomerState } from "@/lib/marketplace-customer-state";

export const dynamic = "force-dynamic";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Shopping Delivery in Lagos, Ogun & Oyo",
  description: "Shop grocery, pharmacy, fashion, and everyday vendors on Fast Fleets 360, pay with Squad, and get dispatch delivery estimates for Lagos, Ogun, and Oyo routes.",
  keywords: [
    "Fast Fleets 360 shopping delivery",
    "FastFleets360 shopping",
    "FAST FLEETS360 shopping",
    "FASTFLEETS 360 shopping",
    "Lagos shopping delivery",
    "Oyo shopping delivery",
    "grocery delivery Lagos",
    "grocery delivery Oyo",
    "pharmacy delivery Lagos",
    "fashion delivery Lagos"
  ],
  alternates: {
    canonical: "/shopping"
  },
  openGraph: {
    title: "Shopping Delivery | Fast Fleets 360",
    description: "Choose a shopping category, pick a vendor, add items, pay with Squad, and track dispatch.",
    url: "/shopping",
    type: "website"
  }
};

export default async function ShoppingPage() {
  const [malls, customerState] = await Promise.all([loadPublicShoppingMalls(), loadMarketplaceCustomerState()]);

  return <ShoppingCategorySelection initialMalls={malls} customerState={customerState} />;
}
