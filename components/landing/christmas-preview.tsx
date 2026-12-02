"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gift, PackageCheck, ShieldCheck, Snowflake, Sparkles } from "lucide-react";

const brandLogo = "/brand/fastfleet-logo-2026-header.png?v=20260717";
const heroImage = "https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?auto=format&fit=crop&w=1800&q=80";

const promises = [
  { icon: PackageCheck, title: "Same-day delivery", body: "Keep every festive plan moving." },
  { icon: ShieldCheck, title: "Tracked from pickup", body: "Know where every parcel is, in real time." },
  { icon: Gift, title: "Made for the season", body: "Send gifts, food, and essentials with ease." }
];

export function ChristmasPreview() {
  return (
    <main className="christmas-preview relative isolate min-h-screen overflow-hidden bg-[#061b2d] text-white">
      <Image src={heroImage} alt="" fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover object-center opacity-45" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(3,19,32,0.98),rgba(4,30,45,0.90)_48%,rgba(5,28,42,0.62)),linear-gradient(0deg,#061b2d_0%,transparent_60%)]" />
      <Snowfall />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-4 pb-10 pt-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-4xl items-center justify-center gap-2 border-y border-white/15 py-2 text-center text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white/75 sm:text-xs">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#ffd876]" />
          A refined holiday campaign concept
        </div>

        <header className="mt-5 flex items-center justify-between gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Fast Fleets 360 home">
            <span className="relative block">
              <Image src={brandLogo} alt="Fast Fleets 360 Logistics" width={56} height={56} priority className="h-11 w-11 rounded-full border border-white/30 bg-white object-contain p-1 shadow-lg" />
              <span className="christmas-logo-cap" aria-hidden="true"><i /></span>
            </span>
            <span className="grid leading-none">
              <strong className="text-base font-black italic tracking-[0.02em] sm:text-xl">Fast Fleets 360</strong>
              <span className="mt-1 text-[0.57rem] font-black uppercase tracking-[0.3em] text-[#ffd876]">Logistics</span>
            </span>
          </Link>
          <Link href="/" className="rounded-full border border-white/25 bg-white/[0.06] px-4 py-2 text-sm font-bold text-white backdrop-blur transition hover:border-white/50 hover:bg-white hover:text-[#082238]">
            Exit preview
          </Link>
        </header>

        <section className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.3fr_0.7fr] lg:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#d44b59] pl-3 text-xs font-black uppercase tracking-[0.17em] text-[#ffe4a4]">
              <Snowflake className="h-4 w-4" />
              Delivering holiday joy, one stop at a time
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              The care behind every <span className="text-[#ffe1a0]">Christmas</span> delivery.
            </h1>
            <p className="mt-6 max-w-xl text-base font-medium leading-7 text-white/75 sm:text-lg">
              From a thoughtful gift to a family feast, Fast Fleets 360 gives every festive delivery the attention it deserves—safe, visible, and dependable.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/book" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-black text-[#072236] shadow-[0_16px_30px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:bg-[#ffe6ab] focus:outline-none focus:ring-4 focus:ring-white/25">
                Book a delivery <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/track" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 bg-white/[0.06] px-6 text-sm font-black text-white backdrop-blur transition hover:border-white/50 hover:bg-white/15">
                Track a parcel
              </Link>
            </div>
          </div>

          <aside className="relative overflow-hidden rounded-[8px] border border-white/20 bg-[#09283b]/85 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:p-7">
            <div className="absolute inset-x-0 top-0 h-1 bg-[#c63f4e]" />
            <div className="absolute -right-9 -top-10 h-32 w-32 rounded-full bg-[#d84352]/25 blur-2xl" />
            <p className="relative text-xs font-black uppercase tracking-[0.22em] text-[#ffd876]">Holiday delivery standard</p>
            <h2 className="relative mt-3 text-2xl font-black leading-tight">Festive plans, executed with care.</h2>
            <div className="relative mt-6 grid gap-4">
              {promises.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex items-start gap-3 border-b border-white/10 py-3.5 last:border-b-0">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#b32638]/30 text-[#ffd876]"><Icon className="h-4 w-4" /></span>
                  <span><strong className="block text-sm font-extrabold">{title}</strong><span className="mt-0.5 block text-sm leading-5 text-white/70">{body}</span></span>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <p className="text-center text-xs font-medium text-white/55">Prototype concept only — no festive changes have been applied to the live experience.</p>
      </div>
    </main>
  );
}

function Snowfall() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 24 }, (_, index) => (
        <span key={index} className="christmas-snowflake" style={{ left: `${(index * 37) % 100}%`, animationDelay: `${-index * 0.7}s`, animationDuration: `${8 + (index % 6)}s`, opacity: 0.25 + (index % 4) * 0.14, transform: `scale(${0.5 + (index % 4) * 0.18})` }}>
          ✦
        </span>
      ))}
    </div>
  );
}
