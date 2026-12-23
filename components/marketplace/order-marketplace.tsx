"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Loader2, Minus, Plus, ShoppingCart, Utensils } from "lucide-react";
import { formatMoney } from "@/lib/format";
import { PLATFORM_CHECKOUT_FEE_NGN } from "@/lib/fare";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { BackButton } from "@/components/ui/back-button";
import { Card } from "@/components/ui/card";
import { AddressAutocompleteInput } from "@/components/location/address-autocomplete-input";
import { StatusBadge } from "@/components/ui/status-badge";
import { useMarketplaceVehicleOptions, type MarketplaceVehicleOption } from "@/components/marketplace/use-marketplace-vehicle-options";
import { LightVehicleOptions } from "@/components/booking/light-vehicle-options";
import { shortVendorDescription, vendorIsOpen, vendorStatusLabel } from "@/lib/vendor-presentation";
import { extractNigerianState } from "@/lib/location/state-matching";
import { openSecureCheckout } from "@/lib/payments/open-secure-checkout";
import { mondayBreakfastPayable } from "@/lib/promos/monday-free-breakfast";
import { MarketplaceHolidayBreakNotice } from "@/components/marketplace/holiday-break-notice";
import { useMarketplaceHolidaySuspended } from "@/components/marketplace/use-marketplace-holiday-suspension";

type StoreItem = {
  id?: string;
  name: string;
  type: string;
  price: number;
  portion?: string;
  imageUrl?: string;
};

export type Store = {
  id?: string;
  businessId?: string;
  name: string;
  area: string;
  address?: string;
  description: string;
  operatingStatus?: "open" | "closed";
  mealTypes?: string[];
  imageUrl?: string;
  items: StoreItem[];
};

export function RestaurantVendorSelection({ stores, customerState }: { stores: Store[]; customerState?: string | null }) {
  const holidaySuspended = useMarketplaceHolidaySuspended();
  const [liveStores, setLiveStores] = useState<Store[]>(stores);
  const orderedStores = useMemo(() => sortRestaurantsForCustomerState(liveStores, customerState), [customerState, liveStores]);
  const openVendorCount = liveStores.filter((store) => vendorIsOpen(store.operatingStatus)).length;
  const itemCount = liveStores.reduce((count, store) => count + store.items.length, 0);

  useEffect(() => {
    setLiveStores(stores);
  }, [stores]);

  return (
    <>
      <BackButton className="section-wrap pb-4 pt-4" />
      <section className="section-wrap pb-28 pt-2 sm:pb-14">
        {holidaySuspended ? <MarketplaceHolidayBreakNotice /> : null}
        <div className="overflow-hidden rounded-fleet border border-fleet-line bg-white shadow-lift">
          <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="p-4 sm:p-5 lg:p-6">
              <span className="text-xs font-black uppercase tracking-[0.18em] text-fleet-ember">Restaurants</span>
              <h1 className="mt-2 text-2xl font-black leading-tight text-fleet-night sm:text-4xl">Choose a restaurant.</h1>
              <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-slate-600">
                Open a restaurant, pick menu items, add your delivery address, and checkout with Squad.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <StatusBadge tone={openVendorCount ? "green" : "amber"}>{openVendorCount} open</StatusBadge>
                <StatusBadge tone="neutral">{itemCount} menu items</StatusBadge>
                {customerState ? <StatusBadge tone="blue">{customerState} restaurants first</StatusBadge> : null}
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db9?auto=format&fit=crop&w=900&q=72"
              alt="Restaurant delivery"
              loading="eager"
              decoding="async"
              className="hidden h-full min-h-[190px] w-full object-cover lg:block"
            />
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {orderedStores.map((store) => (
            <Link key={store.id || store.name} href={`/restaurants/${store.id || itemKey(store.name, "kitchen")}`} className="group block focus:outline-none focus:ring-2 focus:ring-fleet-ember">
              <article className="overflow-hidden rounded-fleet border border-fleet-line bg-white shadow-[0_8px_18px_rgba(8,17,31,0.06)] transition hover:-translate-y-1 hover:border-fleet-ember">
                <div className="relative h-28 overflow-hidden bg-fleet-paper">
                  {store.imageUrl ? (
                    <Image src={store.imageUrl} alt={store.name} fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" quality={62} loading="lazy" className="object-cover transition duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="grid h-full w-full place-items-center text-fleet-ember">
                      <Utensils className="h-8 w-8" />
                    </div>
                  )}
                  <div className="absolute left-2 top-2 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-white/95 px-2.5 py-1 text-[0.6rem] font-black uppercase tracking-[0.1em] text-fleet-ember">{store.area}</span>
                    <StatusBadge tone={holidaySuspended ? "amber" : vendorIsOpen(store.operatingStatus) ? "green" : "red"} className="bg-white/95">{holidaySuspended ? "Holiday Break – Orders Resume January 11, 2027" : vendorStatusLabel(store.operatingStatus)}</StatusBadge>
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex items-start justify-between gap-3">
                    <span className="min-w-0">
                      <strong className="line-clamp-1 block text-base font-black leading-tight text-fleet-night">{store.name}</strong>
                      <span className="mt-1 line-clamp-2 block text-xs font-bold leading-5 text-slate-500">{shortVendorDescription(store.description)}</span>
                    </span>
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-fleet-ember transition group-hover:translate-x-0.5" />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5 text-[0.65rem] font-black text-slate-500">
                    <span className="rounded-full bg-fleet-paper px-2 py-1">{store.items.length} items</span>
                    {store.mealTypes?.slice(0, 2).map((mealType) => (
                      <span key={mealType} className="rounded-full bg-fleet-paper px-2 py-1">{mealType}</span>
                    ))}
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function sortRestaurantsForCustomerState(stores: Store[], customerState?: string | null) {
  const preferred = String(customerState || "").trim().toLowerCase();
  return [...stores].sort((left, right) => {
    const leftLocal = preferred && extractNigerianState(left.address || left.area).toLowerCase() === preferred ? 0 : 1;
    const rightLocal = preferred && extractNigerianState(right.address || right.area).toLowerCase() === preferred ? 0 : 1;
    const leftOpen = vendorIsOpen(left.operatingStatus) ? 0 : 1;
    const rightOpen = vendorIsOpen(right.operatingStatus) ? 0 : 1;
    return leftLocal - rightLocal || leftOpen - rightOpen || left.name.localeCompare(right.name);
  });
}

export function OrderMarketplace({ title, eyebrow, stores, kind }: { title: string; eyebrow: string; stores: Store[]; kind: "restaurant" | "shopping" }) {
  const router = useRouter();
  const [liveStores, setLiveStores] = useState<Store[]>(stores);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "wallet">("card");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [interstateConfirmed, setInterstateConfirmed] = useState(false);
  const [freshDeliveryPromptOpen, setFreshDeliveryPromptOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<MarketplaceVehicleOption | null>(null);
  const [fulfilmentMethod, setFulfilmentMethod] = useState<"DELIVERY" | "PICKUP">("DELIVERY");
  const [mondayBreakfastDiscount, setMondayBreakfastDiscount] = useState(0);
  const [activeMenuType, setActiveMenuType] = useState("All Items");
  const [checkoutIsVisible, setCheckoutIsVisible] = useState(false);
  const checkoutRef = useRef<HTMLDivElement | null>(null);
  const holidaySuspended = useMarketplaceHolidaySuspended();
  const orderingOpen = !holidaySuspended && liveStores.every((store) => vendorIsOpen(store.operatingStatus));

  useEffect(() => {
    setLiveStores(stores);
  }, [stores]);

  useEffect(() => {
    const checkoutElement = checkoutRef.current;
    if (!checkoutElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setCheckoutIsVisible(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: "0px 0px -30% 0px" }
    );

    observer.observe(checkoutElement);
    return () => observer.disconnect();
  }, []);

  const selectedItems = useMemo(
    () =>
      liveStores.flatMap((store) =>
        store.items
          .map((item) => {
            const key = itemKey(store.id || store.name, item.id || item.name);
            const quantity = quantities[key] || 0;
            return {
              ...item,
              store: store.name,
              storeAddress: store.address || store.area || store.name,
              storeId: store.id,
              businessId: store.businessId,
              key,
              quantity,
              subtotal: quantity * item.price
            };
          })
          .filter((item) => item.quantity > 0)
      ),
    [quantities, liveStores]
  );
  const checkoutItems = useMemo(
    () =>
      selectedItems.map(({ name, store, storeAddress, storeId, businessId, quantity, price, subtotal }) => ({
        name,
        store,
        storeAddress,
        storeId,
        businessId,
        quantity,
        price,
        subtotal
      })),
    [selectedItems]
  );
  const { options: vehicleOptions, loading: vehicleLoading, error: vehicleError, resolutionCandidates } = useMarketplaceVehicleOptions({ kind, address, items: checkoutItems });
  const checkoutEstimate = selectedVehicle;
  const itemsTotal = selectedItems.reduce((sum, item) => sum + item.subtotal, 0);
  const platformFee = fulfilmentMethod === "PICKUP" ? PLATFORM_CHECKOUT_FEE_NGN : checkoutEstimate?.platformFee ?? PLATFORM_CHECKOUT_FEE_NGN;
  const deliveryFee = fulfilmentMethod === "PICKUP" ? 0 : checkoutEstimate?.deliveryFee ?? 0;
  const breakfastPrice = mondayBreakfastPayable({ foodSubtotalNgn: itemsTotal, subsidyNgn: mondayBreakfastDiscount, platformFeeNgn: platformFee, deliveryFeeNgn: deliveryFee });
  const total = breakfastPrice.totalNgn;
  const menuTypes = useMemo(() => {
    const types = liveStores.flatMap((store) => store.items.map((item) => item.type).filter(Boolean));
    return ["All Items", ...Array.from(new Set(types))];
  }, [liveStores]);
  const menuItems = useMemo(
    () =>
      liveStores
        .flatMap((store) =>
          store.items.map((item) => {
            const key = itemKey(store.id || store.name, item.id || item.name);
            return { store, item, key, quantity: quantities[key] || 0 };
          })
        )
        .filter(({ item }) => activeMenuType === "All Items" || item.type === activeMenuType),
    [activeMenuType, liveStores, quantities]
  );

  useEffect(() => {
    if (!menuTypes.includes(activeMenuType)) setActiveMenuType("All Items");
  }, [activeMenuType, menuTypes]);

  useEffect(() => {
    setInterstateConfirmed(false);
    setFreshDeliveryPromptOpen(false);
  }, [checkoutEstimate?.interstateDispatch, checkoutEstimate?.requiresFreshDeliveryConfirmation, checkoutEstimate?.distanceKm]);

  useEffect(() => {
    setSelectedVehicle((current) => vehicleOptions.find((option) => option.id === current?.id && option.availability.status !== "unavailable") || null);
  }, [vehicleOptions]);

  useEffect(() => {
    if (kind !== "restaurant" || !checkoutItems.length) { setMondayBreakfastDiscount(0); return; }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/marketplace/monday-breakfast", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: "restaurant", items: checkoutItems }), signal: controller.signal });
        const quote = await response.json().catch(() => ({}));
        if (!controller.signal.aborted) setMondayBreakfastDiscount(response.ok && quote.eligible ? Math.min(itemsTotal, Number(quote.subsidyNgn || 0)) : 0);
      } catch { if (!controller.signal.aborted) setMondayBreakfastDiscount(0); }
    }, 250);
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, [checkoutItems, itemsTotal, kind]);

  function changeQuantity(key: string, delta: number) {
    if (!orderingOpen) return;
    setQuantities((current) => ({ ...current, [key]: Math.max(0, (current[key] || 0) + delta) }));
  }

  async function checkout(freshDeliveryConfirmed = false) {
    setMessage(null);
    if (!orderingOpen) {
      setMessage(holidaySuspended ? "Holiday Break – Orders Resume January 11, 2027." : "This restaurant is currently closed and cannot accept orders.");
      return;
    }
    if (selectedItems.length === 0) {
      setMessage("Add at least one item before checkout.");
      return;
    }
    if (paymentMethod === "card" && !email.trim()) {
      setMessage("Enter an email address for Squad checkout.");
      return;
    }
    if (fulfilmentMethod === "DELIVERY" && address.trim().length < 6) {
      setMessage("Enter the delivery street address.");
      return;
    }
    if (fulfilmentMethod === "DELIVERY" && (vehicleLoading || !selectedVehicle)) {
      setMessage(vehicleError || "Choose an available Bicycle or Bike rider option before checkout.");
      return;
    }
    if (fulfilmentMethod === "DELIVERY" && !selectedVehicle?.allowed) {
      setMessage(selectedVehicle?.policyMessage || "This order cannot be delivered to that address.");
      return;
    }
    if (fulfilmentMethod === "DELIVERY" && selectedVehicle?.requiresFreshDeliveryConfirmation && !freshDeliveryConfirmed) {
      setFreshDeliveryPromptOpen(true);
      return;
    }
    if (fulfilmentMethod === "DELIVERY" && selectedVehicle?.interstateDispatch && !interstateConfirmed) {
      setMessage(selectedVehicle.policyMessage || "Confirm the interstate delivery timing before checkout.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/marketplace/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          email,
          phone,
          address,
          items: checkoutItems,
          fees: {
            platformFee,
            deliveryFee
          },
          amount: total,
          mondayBreakfastRequested: kind === "restaurant" && mondayBreakfastDiscount > 0,
          interstateConfirmed,
          freshDeliveryConfirmed,
          vehicleOption: selectedVehicle?.id,
          fulfilmentMethod
          , paymentMethod
        })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Checkout failed.");
      const deliveryCode = String(payload.reference || `FFM-${Date.now()}`).toUpperCase();
      const businessOrder = Boolean(payload.businessOrder);
      const stored = JSON.parse(localStorage.getItem("fastfleet.next.deliveries") || "[]");
      localStorage.setItem(
        "fastfleet.next.deliveries",
        JSON.stringify([
          {
            user_id: payload.userId || null,
            customer_id: payload.userId || null,
            delivery_code: deliveryCode,
            pickup_address: selectedItems.map((item) => item.store).filter(Boolean).join(", ") || (kind === "restaurant" ? "Restaurant pickup" : "Shopping pickup"),
            dropoff_address: address,
            status: payload.status || (businessOrder ? "received" : "searching"),
            vehicle_type: payload.vehicle || selectedVehicle?.vehicle || "bike",
            vehicle_subtype: payload.vehicleSubtype || null,
            delivery_speed: selectedVehicle?.deliverySpeed || "same_day",
            price_ngn: total,
            distance_km: fulfilmentMethod === "PICKUP" ? 0 : selectedVehicle?.distanceKm,
            eta_minutes: fulfilmentMethod === "PICKUP" ? 0 : selectedVehicle?.etaMinutes,
            metadata: { vehicle_subtype: payload.vehicleSubtype || null },
            source: businessOrder ? "business_marketplace_order" : `${kind}_checkout`,
            marketplace_kind: kind,
            items: selectedItems.map(({ name, store, quantity }) => ({ name, store, quantity })),
            created_at: new Date().toISOString()
          },
          ...stored
        ])
      );
      if (paymentMethod === "wallet") {
        router.push(`/account/orders/${encodeURIComponent(deliveryCode)}`);
      } else if (payload.authorizationUrl) {
        await openSecureCheckout(payload.authorizationUrl);
      } else throw new Error("Secure card checkout failed.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Checkout failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
    <BackButton className="section-wrap pb-4 pt-4" />
    <section className="section-wrap pb-28 pt-2 sm:pb-12">
      {holidaySuspended ? <MarketplaceHolidayBreakNotice /> : null}
      <div className="mb-5 overflow-hidden rounded-[22px] border border-fleet-line bg-white shadow-lift">
        <div className="grid gap-0 md:grid-cols-[240px_minmax(0,1fr)]">
          <div className="relative h-48 overflow-hidden bg-fleet-paper sm:h-56 md:h-full md:min-h-[205px]">
            <img
              src={liveStores[0]?.imageUrl || "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=72"}
              alt={title}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[0.62rem] font-black uppercase tracking-[0.13em] text-fleet-ember shadow-[0_8px_20px_rgba(8,17,31,0.14)]">{eyebrow}</span>
          </div>
          <div className="p-4 sm:p-5 md:flex md:flex-col md:justify-center">
            <h1 className="break-words text-2xl font-black leading-tight text-fleet-night sm:text-4xl">{title}</h1>
            <p className="mt-2 text-sm font-semibold leading-6 text-slate-600">{liveStores[0]?.area || liveStores[0]?.address || "Verified Fast Fleets 360 vendor"} · {menuItems.length} items</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <StatusBadge tone={orderingOpen ? "green" : "amber"}>{holidaySuspended ? "Holiday Break – Orders Resume January 11, 2027" : orderingOpen ? "Open for orders" : "Closed"}</StatusBadge>
              <StatusBadge tone="neutral">{selectedItems.length} selected</StatusBadge>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="min-w-0">
          <div className="rounded-fleet border border-fleet-line bg-white p-4 shadow-[0_10px_24px_rgba(8,17,31,0.06)] sm:p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-black uppercase tracking-[0.18em] text-fleet-ember">Menu</span>
                <h2 className="mt-1 break-words text-xl font-black leading-tight text-fleet-night sm:text-2xl">Choose your items</h2>
              </div>
              <StatusBadge tone="green">{menuItems.length} items</StatusBadge>
            </div>
            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
              {menuTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setActiveMenuType(type)}
                  className={cn(
                    "inline-flex min-h-10 shrink-0 items-center rounded-full px-4 text-sm font-black transition",
                    activeMenuType === type ? "bg-fleet-ember text-white shadow-[0_12px_26px_rgba(244,126,24,0.20)]" : "bg-fleet-paper text-fleet-night hover:bg-white hover:shadow-[0_10px_24px_rgba(8,17,31,0.08)]"
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
            {!orderingOpen ? <div className="mt-4 rounded-fleet border border-rose-200 bg-rose-50 p-3 text-sm font-bold text-rose-800">{holidaySuspended ? "Holiday Break – Orders Resume January 11, 2027. You can browse the menu, but ordering is unavailable." : "This restaurant is closed right now. You can browse the menu, but ordering is unavailable."}</div> : null}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 xl:grid-cols-4">
            {menuItems.length ? (
              menuItems.map(({ store, item, key, quantity }) => (
                <RestaurantMenuItemCard key={key} store={store} item={item} itemKeyValue={key} quantity={quantity} showStoreName={liveStores.length > 1} orderingOpen={orderingOpen} onQuantity={changeQuantity} />
              ))
            ) : (
              <Card className="col-span-full p-5 text-center">
                <h3 className="text-xl font-black text-fleet-night">No items here yet</h3>
                <p className="mt-2 text-sm font-semibold leading-6 text-slate-600">Try another menu category.</p>
              </Card>
            )}
          </div>
        </div>

        <div ref={checkoutRef}>
        <Card className="p-4 sm:p-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.16em] text-fleet-ember">Checkout</span>
              <strong className="mt-1 block text-3xl font-black text-fleet-night">{formatMoney(total)}</strong>
            </div>
            <StatusBadge tone="green">{selectedItems.length} items</StatusBadge>
          </div>

          <div className="mt-5 grid gap-3">
            {selectedItems.length === 0 ? <div className="rounded-fleet bg-fleet-paper p-3 text-sm font-bold text-slate-500">No items selected yet.</div> : null}
            {selectedItems.map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-3 rounded-fleet bg-fleet-paper p-3">
                <span className="min-w-0">
                  <strong className="block truncate text-sm font-black text-fleet-night">{item.name}</strong>
                  <span className="text-xs font-bold text-slate-500">{item.quantity} portion · {item.store}</span>
                </span>
                <strong className="text-sm font-black text-fleet-night">{formatMoney(item.subtotal)}</strong>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-2 text-sm font-bold">
            <Summary label="Items" value={formatMoney(itemsTotal)} />
              {mondayBreakfastDiscount > 0 ? <Summary label="Monday Breakfast Discount" value={`−${formatMoney(mondayBreakfastDiscount)}`} /> : null}
              <Summary label="Platform fee" value={formatMoney(platformFee)} />
              <Summary label="Delivery fee" value={fulfilmentMethod === "PICKUP" ? "₦0" : vehicleLoading ? "Estimating..." : checkoutEstimate ? formatMoney(deliveryFee) : "Choose a rider"} />
              {checkoutEstimate?.campus?.lecturerBenefit ? <div className="rounded-fleet bg-emerald-50 p-3 text-xs font-bold leading-5 text-emerald-800">{checkoutEstimate.campus.message}</div> : null}
            {checkoutEstimate ? <Summary label="Route distance" value={`${checkoutEstimate.distanceKm.toFixed(1)} km`} /> : null}
          </div>

          {kind === "restaurant" && mondayBreakfastDiscount > 0 ? <div className="mt-4 rounded-fleet border border-emerald-200 bg-emerald-50 p-3 text-xs font-bold leading-5 text-emerald-900"><strong className="block">MONDAY FREE BREAKFAST</strong>Get up to ₦3,000 off your meal · Every Monday · 10 AM – 12 PM WAT. Available for pickup and delivery.</div> : null}

          <div className="mt-5 grid gap-3">
            <input className="form-input" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email for receipt" type="email" />
            <input className="form-input" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Phone number" inputMode="tel" />
            <div className="grid grid-cols-2 gap-2"><Button type="button" variant={paymentMethod === "card" ? "primary" : "secondary"} onClick={() => setPaymentMethod("card")}>Card</Button><Button type="button" variant={paymentMethod === "wallet" ? "primary" : "secondary"} onClick={() => setPaymentMethod("wallet")}>Wallet</Button></div>
            <div className="grid grid-cols-2 gap-2"><Button type="button" variant={fulfilmentMethod === "DELIVERY" ? "primary" : "secondary"} onClick={() => setFulfilmentMethod("DELIVERY")}>Delivery</Button><Button type="button" variant={fulfilmentMethod === "PICKUP" ? "primary" : "secondary"} onClick={() => setFulfilmentMethod("PICKUP")}>Pick-up</Button></div>
            {fulfilmentMethod === "PICKUP" ? <div className="rounded-fleet bg-emerald-50 p-3 text-xs font-bold leading-5 text-emerald-800">Collect directly from: {liveStores[0]?.address || liveStores[0]?.area || "the verified vendor address"}. No rider or delivery fee is included. The vendor will verify your secure pickup code.</div> : <><AddressAutocompleteInput label="Delivery address" value={address} onChange={setAddress} onSelect={(selection) => setAddress(selection.address)} resolutionCandidates={resolutionCandidates} placeholder="Enter recipient street address" /><LightVehicleOptions options={vehicleOptions} selectedId={selectedVehicle?.id || ""} loading={vehicleLoading} error={vehicleError} onSelect={(option) => setSelectedVehicle(option as MarketplaceVehicleOption)} /></>}
            {checkoutEstimate?.policyMessage ? <div className={`rounded-fleet p-3 text-xs font-bold leading-5 ${checkoutEstimate.allowed ? "bg-blue-50 text-blue-800" : "bg-rose-50 text-rose-800"}`}>{checkoutEstimate.policyMessage}</div> : null}
            {checkoutEstimate?.interstateDispatch ? (
              <label className="flex items-start gap-2 rounded-fleet border border-amber-200 bg-amber-50 p-3 text-xs font-bold leading-5 text-amber-900">
                <input type="checkbox" className="mt-0.5" checked={interstateConfirmed} onChange={(event) => setInterstateConfirmed(event.target.checked)} />
                I understand this is an interstate dispatch and delivery timing starts after the seller prepares my order.
              </label>
            ) : null}
            {checkoutEstimate?.requiresFreshDeliveryConfirmation && freshDeliveryPromptOpen ? (
              <div role="alert" className="rounded-fleet border border-amber-200 bg-amber-50 p-3 text-xs font-bold leading-5 text-amber-950">
                <strong className="block text-sm">This {kind === "shopping" ? "store" : "kitchen"} is quite far away from you. Continue?</strong>
                <p className="mt-1 text-amber-900">Fresh food may take longer to reach you. Please confirm before payment.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button type="button" size="sm" variant="secondary" onClick={() => router.push(kind === "restaurant" ? "/restaurants" : "/shopping")}>No, pick a closer {kind === "shopping" ? "store" : "kitchen"}</Button>
                  <Button type="button" size="sm" onClick={() => checkout(true)} disabled={loading}>Yes, continue</Button>
                </div>
              </div>
            ) : null}
            <Button type="button" onClick={() => checkout()} disabled={!orderingOpen || loading || (fulfilmentMethod === "DELIVERY" && (vehicleLoading || !selectedVehicle?.allowed || Boolean(selectedVehicle?.interstateDispatch && !interstateConfirmed)))}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShoppingCart className="h-4 w-4" />}
              {paymentMethod === "wallet" ? "Pay with Wallet" : "Pay with Squad"}
            </Button>
          </div>
          {message || vehicleError ? <div className="mt-3 rounded-fleet bg-amber-50 p-3 text-xs font-bold leading-5 text-amber-800">{message || vehicleError}</div> : null}
        </Card>
        </div>
      </div>
      <MobileCartBar
        count={selectedItems.length}
        total={total}
        label="Your Order"
        visible={!checkoutIsVisible}
        onOpen={() => {
          setCheckoutIsVisible(true);
          checkoutRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      />
    </section>
    </>
  );
}

function RestaurantMenuItemCard({
  store,
  item,
  itemKeyValue,
  quantity,
  showStoreName,
  orderingOpen,
  onQuantity,
}: {
  store: Store;
  item: StoreItem;
  itemKeyValue: string;
  quantity: number;
  showStoreName: boolean;
  orderingOpen: boolean;
  onQuantity: (key: string, delta: number) => void;
}) {
  return (
    <article className="flex min-h-full flex-col overflow-hidden rounded-[16px] border border-fleet-line bg-white shadow-[0_8px_18px_rgba(8,17,31,0.06)] transition hover:border-fleet-ember">
      <div className="relative h-28 overflow-hidden bg-fleet-paper sm:h-32">
        {item.imageUrl ? (
          <Image src={item.imageUrl} alt={item.name} fill sizes="(min-width: 1280px) 18vw, (min-width: 768px) 30vw, 50vw" quality={62} loading="lazy" className="object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center text-fleet-ember">
            <Utensils className="h-7 w-7" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-fleet-paper px-2 py-0.5 text-[0.58rem] font-black uppercase tracking-[0.1em] text-fleet-ember">{item.type}</span>
          {showStoreName ? <span className="rounded-full bg-fleet-paper px-2 py-0.5 text-[0.58rem] font-black uppercase tracking-[0.1em] text-slate-500">{store.name}</span> : null}
        </div>
        <h3 className="mt-1.5 line-clamp-2 min-h-[2.25rem] break-words text-sm font-black leading-tight text-fleet-night">{item.name}</h3>
        <p className="mt-1 line-clamp-1 text-[0.7rem] font-bold leading-4 text-slate-500">{item.portion || "1 portion"}</p>
        <strong className="mt-2 block text-base font-black text-fleet-ember">{formatMoney(item.price)}</strong>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <div className="inline-flex h-9 items-center rounded-[12px] bg-fleet-paper p-0.5">
            <button type="button" disabled={!orderingOpen} onClick={() => onQuantity(itemKeyValue, -1)} className="grid h-8 w-8 place-items-center rounded-[10px] text-fleet-night disabled:opacity-40" aria-label={`Remove ${item.name}`}>
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-7 text-center text-xs font-black text-fleet-night">{quantity}</span>
            <button type="button" disabled={!orderingOpen} onClick={() => onQuantity(itemKeyValue, 1)} className="grid h-8 w-8 place-items-center rounded-[10px] bg-fleet-night text-white shadow-[0_8px_18px_rgba(8,17,31,0.16)] disabled:opacity-40" aria-label={`Add ${item.name}`}>
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <strong className="text-xs font-black text-fleet-night">{formatMoney(quantity * item.price)}</strong>
        </div>
      </div>
    </article>
  );
}

function MobileCartBar({ count, total, label, visible, onOpen }: { count: number; total: number; label: string; visible: boolean; onOpen: () => void }) {
  if (!count || !visible) return null;
  return (
    <div className="fixed inset-x-3 bottom-24 z-40 mx-auto flex max-w-xl items-center gap-3 rounded-[20px] border border-fleet-ember/20 bg-white/95 p-3 shadow-[0_18px_48px_rgba(8,17,31,0.18)] backdrop-blur-2xl lg:hidden">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[16px] bg-orange-50 text-fleet-ember">
        <ShoppingCart className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <strong className="block text-sm font-black text-fleet-night">{label}</strong>
        <span className="text-xs font-bold text-slate-500">{count} item{count === 1 ? "" : "s"}</span>
      </span>
      <strong className="text-sm font-black text-fleet-night">{formatMoney(total)}</strong>
      <Button type="button" size="sm" onClick={onOpen}>View Cart</Button>
    </div>
  );
}

function itemKey(store: string, item: string) {
  return `${store}:${item}`;
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-fleet bg-fleet-paper px-3 py-2">
      <span className="text-slate-500">{label}</span>
      <strong className="text-fleet-night">{value}</strong>
    </div>
  );
}
