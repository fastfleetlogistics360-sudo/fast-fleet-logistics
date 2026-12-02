import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, Gift, MapPinned, PackageCheck, ShoppingBag, Sparkles, Truck, Utensils, WalletCards } from "lucide-react";

const brandLogo = "/brand/fastfleet-logo-2026-header.png?v=20260717";

const actions = [
  { title: "Send a parcel", detail: "Book a rider", icon: Truck, href: "/book", tone: "bg-[#102e45] text-white" },
  { title: "Order food", detail: "Festive favourites", icon: Utensils, href: "/restaurants", tone: "bg-[#f8ece1] text-[#a54a22]" },
  { title: "Shop local", detail: "Delivered to you", icon: ShoppingBag, href: "/shopping", tone: "bg-[#e8f2ed] text-[#176244]" },
  { title: "Track delivery", detail: "See it in motion", icon: MapPinned, href: "/track", tone: "bg-[#edf1f7] text-[#315475]" }
];

export function ChristmasHubPreview() {
  return (
    <main className="min-h-screen bg-[#f4f5f2] pb-16 text-[#10283b]">
      <div className="bg-[#09273a] px-4 py-2 text-center text-[0.65rem] font-black uppercase tracking-[0.16em] text-white/75 sm:text-xs">
        <span className="inline-flex items-center gap-2"><Sparkles className="h-3.5 w-3.5 text-[#f2ca73]" /> Holiday hub preview <span className="hidden text-white/40 sm:inline">/</span><span className="hidden sm:inline">Premium seasonal direction</span></span>
      </div>
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <header className="flex items-center justify-between py-5">
          <Link href="/christmas-preview" className="flex items-center gap-3" aria-label="Return to Christmas landing preview">
            <span className="relative block"><Image src={brandLogo} alt="Fast Fleets 360" width={48} height={48} className="h-10 w-10 rounded-full border border-[#dbe2e3] bg-white object-contain p-1" /><span className="christmas-logo-cap" aria-hidden="true"><i /></span></span>
            <span className="grid leading-none"><strong className="text-sm font-black tracking-tight sm:text-base">Fast Fleets 360</strong><span className="mt-1 text-[0.54rem] font-black uppercase tracking-[0.24em] text-[#a9404b]">Holiday service</span></span>
          </Link>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#102e45] text-sm font-black text-white">A</span>
        </header>

        <section className="relative overflow-hidden rounded-[12px] bg-[#102e45] px-5 py-7 text-white shadow-[0_18px_46px_rgba(16,40,59,0.16)] sm:px-8 sm:py-8">
          <div className="absolute inset-y-0 right-0 hidden w-[43%] bg-[radial-gradient(circle_at_74%_45%,rgba(203,65,79,0.55),transparent_13%),radial-gradient(circle_at_72%_48%,rgba(242,202,115,0.3),transparent_35%)] sm:block" />
          <div className="relative max-w-2xl"><span className="inline-flex items-center gap-2 border-l-2 border-[#edc674] pl-3 text-[0.68rem] font-black uppercase tracking-[0.16em] text-[#f6dfa6]"><Gift className="h-3.5 w-3.5" /> Holiday delivery, made effortless</span><h1 className="mt-4 text-3xl font-black tracking-[-0.035em] sm:text-4xl">Good morning, Ade.</h1><p className="mt-2 max-w-xl text-sm font-medium leading-6 text-white/75 sm:text-base">Everything you need to send, order, or track with confidence this season.</p><Link href="/book" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-black text-[#102e45] transition hover:bg-[#f5db9c]">Start a delivery <ArrowRight className="h-4 w-4" /></Link></div>
        </section>

        <section className="mt-7" aria-labelledby="holiday-actions"><div className="mb-3 flex items-end justify-between"><div><span className="text-[0.65rem] font-black uppercase tracking-[0.15em] text-[#a9404b]">For today</span><h2 id="holiday-actions" className="mt-1 text-xl font-black tracking-tight">How can we help?</h2></div><Link href="/services" className="text-sm font-bold text-[#315475] hover:text-[#a9404b]">View all services</Link></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{actions.map(({ title, detail, icon: Icon, href, tone }) => <Link key={title} href={href} className="group rounded-[10px] border border-[#dde5e5] bg-white p-4 shadow-[0_8px_22px_rgba(16,40,59,0.05)] transition hover:-translate-y-0.5 hover:border-[#b9cbcf]"><span className={`grid h-11 w-11 place-items-center rounded-full ${tone}`}><Icon className="h-5 w-5" /></span><strong className="mt-4 block text-sm font-black">{title}</strong><span className="mt-1 block text-xs font-medium text-slate-500">{detail}</span></Link>)}</div></section>

        <section className="mt-7 grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[10px] border border-[#dde5e5] bg-white p-5 shadow-[0_8px_22px_rgba(16,40,59,0.05)]"><div className="flex items-center justify-between"><div><span className="text-[0.65rem] font-black uppercase tracking-[0.15em] text-[#a9404b]">Seasonal service standard</span><h2 className="mt-1 text-lg font-black">Delivery confidence, at a glance.</h2></div><PackageCheck className="h-6 w-6 text-[#b74450]" /></div><div className="mt-5 grid grid-cols-3 border-t border-[#e6ecec] pt-4"><Metric label="Active deliveries" value="02" helper="In motion" /><Metric label="Wallet balance" value="₦ —" helper="Available now" /><Metric label="Support" value="24/7" helper="Here when needed" /></div></div>
          <div className="rounded-[10px] bg-[#a9404b] p-5 text-white shadow-[0_12px_28px_rgba(169,64,75,0.18)]"><span className="inline-flex items-center gap-2 text-[0.65rem] font-black uppercase tracking-[0.15em] text-[#ffe5ac]"><Clock3 className="h-3.5 w-3.5" /> Plan ahead</span><h2 className="mt-2 text-xl font-black leading-tight">A little preparation goes a long way.</h2><p className="mt-2 text-sm leading-5 text-white/75">Schedule your important festive deliveries early and keep the day moving beautifully.</p><Link href="/book" className="mt-5 inline-flex items-center gap-1 text-sm font-black text-[#ffe5ac] hover:text-white">Schedule a delivery <ArrowRight className="h-4 w-4" /></Link></div>
        </section>
      </div>
    </main>
  );
}

function Metric({ label, value, helper }: { label: string; value: string; helper: string }) {
  return <div className="border-r border-[#e6ecec] px-3 first:pl-0 last:border-0 last:pr-0"><span className="block text-[0.65rem] font-bold text-slate-500">{label}</span><strong className="mt-1 block text-lg font-black">{value}</strong><span className="block text-[0.68rem] font-medium text-slate-400">{helper}</span></div>;
}
