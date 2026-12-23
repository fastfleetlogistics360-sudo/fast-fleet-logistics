"use client";

import { useEffect, useState } from "react";
import { isMarketplaceHolidaySuspended, MARKETPLACE_HOLIDAY_END, MARKETPLACE_HOLIDAY_START } from "@/lib/marketplace-holiday-suspension";

// Updates an already-open storefront at each WAT boundary; enforcement still
// lives on the server route and does not depend on this browser helper.
export function useMarketplaceHolidaySuspended() {
  const [suspended, setSuspended] = useState(() => isMarketplaceHolidaySuspended());

  useEffect(() => {
    const refresh = () => setSuspended(isMarketplaceHolidaySuspended());
    const now = Date.now();
    const boundaries = [Date.parse(MARKETPLACE_HOLIDAY_START), Date.parse(MARKETPLACE_HOLIDAY_END)];
    const next = boundaries.find((boundary) => boundary > now);
    if (!next) return;
    const timeout = window.setTimeout(refresh, next - now + 5);
    return () => window.clearTimeout(timeout);
  }, [suspended]);

  return suspended;
}
