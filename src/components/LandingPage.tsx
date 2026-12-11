"use client";

import React, { useState } from "react";
import {
  BatteryCharging,
  Gauge,
  Cog,
  ShieldCheck,
  Truck,
  Gift,
  Wrench,
  Star,
  MapPin,
  Clock,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  Eye,
  Sparkles,
} from "lucide-react";
import {
  BIKE_MODELS,
  CUSTOMER_REVIEWS,
  FAQS,
  type BikeModel,
} from "@/data/bikes";
import LeadForm from "./LeadForm";
import BikeModal from "./BikeModal";
import SavingsCalculator from "./SavingsCalculator";

type FilterKey = "ALL" | "EMotorad" | "Hero Lectro" | "Fat Tyre" | "UNDER_35K";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "ALL", label: "All 8 Models" },
  { key: "EMotorad", label: "EMotorad" },
  { key: "Hero Lectro", label: "Hero Lectro" },
  { key: "Fat Tyre", label: "Fat Tyre Beasts" },
  { key: "UNDER_35K", label: "Under ₹35,000" },
];

export default function LandingPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("ALL");
  const [selectedBike, setSelectedBike] = useState<string>("EMotorad T-Rex Air");
  const [formHighlighted, setFormHighlighted] = useState(false);
  const [modalBike, setModalBike] = useState<BikeModel | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const filteredBikes = BIKE_MODELS.filter((bike) => {
    if (activeFilter === "ALL") return true;
    if (activeFilter === "EMotorad") return bike.brand === "EMotorad";
    if (activeFilter === "Hero Lectro") return bike.brand === "Hero Lectro";
    if (activeFilter === "Fat Tyre") return bike.category === "Fat Tyre";
    if (activeFilter === "UNDER_35K") return bike.price <= 35000;
    return true;
  });

  function scrollToFormWithBike(bikeName?: string) {
    if (bikeName) {
      setSelectedBike(bikeName);
    }
    setModalBike(null);
    const el = document.getElementById("book-ride");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setFormHighlighted(true);
    setTimeout(() => setFormHighlighted(false), 2400);
  }

  return (
    <div className="min-h-screen bg-[#161e27] text-slate-100 pb-20 md:pb-0">
      {/* Top Announcement Strip in Brand Charcoal #263240 + Brand Green #77B32F */}
      <div className="bg-[#263240] px-4 py-2 text-center text-xs font-medium text-slate-200 border-b border-white/10">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="font-semibold text-[#9ee04d]">
            Whitefield, Bangalore Experience Store
          </span>
          <span className="hidden sm:inline text-white/30">•</span>
          <span>Free Accessories + Free Assembly</span>
          <span className="hidden sm:inline text-white/30">•</span>
          <span>Same-Day Delivery Before 3 PM</span>
        </span>
      </div>

      {/* Crisp White Sticky Header — Seamless Logo Integration, Zero External Links */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="EbykeShop Logo"
              className="h-10 w-auto object-contain"
            />
            <div className="leading-tight">
              <span className="font-display text-xl font-bold tracking-tight text-[#263240]">
                Ebyke<span className="text-[#77b32f]">Shop</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                Bangalore E-Cycles
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#263240] md:flex">
            <a href="#models" className="hover:text-[#77b32f] transition">
              Models (8)
            </a>
            <a href="#why-us" className="hover:text-[#77b32f] transition">
              Why EbykeShop
            </a>
            <a href="#reviews" className="hover:text-[#77b32f] transition">
              Reviews
            </a>
            <a href="#faq" className="hover:text-[#77b32f] transition">
              FAQ
            </a>
          </nav>

          <button
            type="button"
            onClick={() => scrollToFormWithBike()}
            className="inline-flex items-center gap-2 rounded-xl bg-[#77b32f] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-[#77b32f]/25 hover:bg-[#669c26] transition sm:text-sm cursor-pointer"
          >
            Book Free Test Ride
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* HERO SECTION — Brand Charcoal #263240 / #161E27 + Eco Lime #77B32F */}
      <section
        id="top"
        className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#263240] via-[#1b2530] to-[#161e27] pt-10 pb-16 sm:pt-14 sm:pb-24"
      >
        {/* Brand green ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-[#77b32f]/18 blur-[130px]"
        />

        <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Copy + Visual Showcase */}
          <div className="lg:col-span-7 lg:pt-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#77b32f]/40 bg-[#77b32f]/15 px-3.5 py-1.5 text-xs font-semibold text-[#b8e87c]">
              <Star className="h-3.5 w-3.5 fill-[#8ccf3c] text-[#8ccf3c]" />
              <span>4.9★ Google Rated · Bangalore&apos;s Multi-Brand E-Bike Store</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]">
              Beat Bangalore Traffic.{" "}
              <span className="bg-gradient-to-r from-[#8ccf3c] via-[#a7df62] to-[#77b32f] bg-clip-text text-transparent">
                Ride Electric for ₹4/Charge.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Test ride India&apos;s top electric bicycles —{" "}
              <strong className="font-semibold text-white">
                EMotorad T-Rex Air, Legend 07, Ranger, Viper
              </strong>{" "}
              &amp;{" "}
              <strong className="font-semibold text-white">
                Hero Lectro Y3, Y3+, Y5, Y5+
              </strong>{" "}
              — all under one roof in Whitefield with free accessories &amp; zero-hassle
              warranty support.
            </p>

            {/* Quick Trust Pills */}
            <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-medium text-slate-100">
              {[
                "No Licence or Registration Needed",
                "Up to 85 km Range",
                "Free Assembly & Same-Day Delivery",
                "Easy EMI Available",
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8ccf3c]" />
                  {pill}
                </span>
              ))}
            </div>

            {/* Hero Featured Visual Card — Real Product Showcase */}
            <div className="mt-8 overflow-hidden rounded-3xl border border-white/12 bg-[#1d2733]/90 p-4 sm:p-5 shadow-xl">
              <div className="grid items-center gap-4 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <div className="relative overflow-hidden rounded-2xl bg-white p-4">
                    <span className="absolute left-3 top-3 rounded-full bg-[#263240] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9ee04d]">
                      Featured · 26% OFF
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://ebykeshop.com/wp-content/uploads/2026/09/viper-sb1.webp"
                      alt="EMotorad Viper Electric Bicycle"
                      className="h-48 w-full object-contain sm:h-52"
                    />
                  </div>
                </div>
                <div className="sm:col-span-5 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#9ee04d]">
                      In Stock Today
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-white">
                      8 Bestselling Models Ready to Ride
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      From ₹28,990 city commuters to ₹66,999 dual-suspension fat-tyre
                      beasts.
                    </p>
                  </div>

                  {/* Mini Thumbnail Strip */}
                  <div className="flex items-center gap-2">
                    {[
                      {
                        name: "T-Rex Air",
                        img: "https://ebykeshop.com/wp-content/uploads/2026/06/Trexair-27.5-royalred1.jpg",
                      },
                      {
                        name: "Legend 07",
                        img: "https://ebykeshop.com/wp-content/uploads/2026/06/legend07-singlespeed-bleedblue1.jpg",
                      },
                      {
                        name: "Ranger",
                        img: "https://ebykeshop.com/wp-content/uploads/2026/06/ranger-large-green1.png",
                      },
                    ].map((thumb) => (
                      <button
                        key={thumb.name}
                        type="button"
                        onClick={() => scrollToFormWithBike(`EMotorad ${thumb.name}`)}
                        title={`Select ${thumb.name}`}
                        className="h-12 w-12 overflow-hidden rounded-xl border border-white/15 bg-white p-1 hover:border-[#77b32f] transition cursor-pointer"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumb.img}
                          alt={thumb.name}
                          className="h-full w-full object-contain"
                        />
                      </button>
                    ))}
                    <a
                      href="#models"
                      className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-[#9ee04d] hover:text-[#b8e87c]"
                    >
                      View all 8 <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Conversion Form (Above the Fold) */}
          <div className="lg:col-span-5">
            <LeadForm
              selectedBike={selectedBike}
              onBikeChange={setSelectedBike}
              highlighted={formHighlighted}
            />
          </div>
        </div>
      </section>

      {/* 4-METRIC VALUE STRIP */}
      <section className="border-b border-white/10 bg-[#1a232d]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { value: "₹3 – ₹5", label: "Cost per full battery charge" },
            { value: "40 – 85 km", label: "Range on a single charge" },
            { value: "Same-Day", label: "Bangalore delivery before 3 PM" },
            { value: "100% Free", label: "Assembly + Free Accessories" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-[#263240]/60 p-4 sm:p-5"
            >
              <p className="font-display text-2xl font-bold text-[#9ee04d] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT CARDS SHOWCASE — ALL 8 REQUESTED MODELS */}
      <section id="models" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#77b32f]/35 bg-[#77b32f]/15 px-3 py-1 text-xs font-semibold text-[#a7df62]">
              <Sparkles className="h-3.5 w-3.5" />
              Curated Bangalore Lineup
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Compare &amp; Test Ride Our Top 8 E-Bicycles
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
              Click any model to pre-fill your test ride request and unlock exclusive
              in-store accessories and EMI offers.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setActiveFilter(f.key)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  activeFilter === f.key
                    ? "bg-[#77b32f] text-white shadow-md shadow-[#77b32f]/25"
                    : "border border-white/15 bg-[#1d2733] text-slate-200 hover:border-[#77b32f]/50 hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredBikes.map((bike) => (
            <article
              key={bike.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#1d2733] transition-all duration-300 hover:-translate-y-1 hover:border-[#77b32f]/60 hover:shadow-2xl hover:shadow-[#77b32f]/15"
            >
              {/* Product Image Stage */}
              <div className="relative bg-white p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#263240] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9ee04d]">
                    {bike.brand}
                  </span>
                  <span className="rounded-full bg-[#77b32f]/15 px-2.5 py-1 text-[10px] font-bold text-[#3f6415]">
                    {bike.badge}
                  </span>
                </div>

                <div
                  onClick={() => setModalBike(bike)}
                  className="mt-3 flex aspect-[4/3] cursor-pointer items-center justify-center overflow-hidden"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={bike.image}
                    alt={`${bike.brand} ${bike.name}`}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-white">
                  {bike.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 line-clamp-2">
                  {bike.tagline}
                </p>

                {/* Price Block */}
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold text-white">
                    ₹{bike.price.toLocaleString("en-IN")}
                  </span>
                  {bike.mrp && (
                    <span className="text-xs text-slate-400 line-through">
                      ₹{bike.mrp.toLocaleString("en-IN")}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-[#9ee04d]">
                  EMI from ₹{bike.emiPerMonth.toLocaleString("en-IN")}/mo · Free Accessories
                </p>

                {/* 3 Spec Pills */}
                <div className="mt-4 grid grid-cols-3 gap-1.5 border-y border-white/10 py-3 text-center">
                  <div className="rounded-lg bg-[#161e27] px-1.5 py-2">
                    <BatteryCharging className="mx-auto h-3.5 w-3.5 text-[#8ccf3c]" />
                    <p className="mt-1 text-[10px] font-semibold text-white truncate">
                      {bike.highlights.battery}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#161e27] px-1.5 py-2">
                    <Gauge className="mx-auto h-3.5 w-3.5 text-[#8ccf3c]" />
                    <p className="mt-1 text-[10px] font-semibold text-white truncate">
                      {bike.highlights.range}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#161e27] px-1.5 py-2">
                    <Cog className="mx-auto h-3.5 w-3.5 text-[#8ccf3c]" />
                    <p className="mt-1 text-[10px] font-semibold text-white truncate">
                      {bike.highlights.gears}
                    </p>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-auto flex gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      scrollToFormWithBike(`${bike.brand} ${bike.name}`)
                    }
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#77b32f] px-3 py-2.5 text-xs font-bold text-white hover:bg-[#86c738] transition cursor-pointer"
                  >
                    Book Test Ride
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalBike(bike)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-white/15 bg-[#263240] px-3 py-2.5 text-xs font-semibold text-slate-100 hover:bg-[#2f3d4d] transition cursor-pointer"
                    aria-label={`View specifications for ${bike.name}`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Specs
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* INTERACTIVE SAVINGS CALCULATOR */}
      <SavingsCalculator onCtaClick={() => scrollToFormWithBike()} />

      {/* WHY CHOOSE EBYKESHOP */}
      <section id="why-us" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#9ee04d]">
            The EbykeShop Advantage
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Why Bangalore Riders Buy From Us
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Simple. Transparent. Authorized. Test ride multiple brands side-by-side
            before you spend a rupee.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Gift,
              title: "Free Accessories Included",
              desc: "Get extra value bundled with your e-bicycle purchase — ask our specialist when you book.",
            },
            {
              icon: Truck,
              title: "Free Assembly & Fast Delivery",
              desc: "100% free assembly. Same-day Bangalore delivery for in-stock orders placed before 3 PM.",
            },
            {
              icon: ShieldCheck,
              title: "Hassle-Free Warranty",
              desc: "Authorized multi-brand store. Just call us for any warranty claim — we coordinate directly with the brand.",
            },
            {
              icon: Wrench,
              title: "Dedicated After-Sales Support",
              desc: "Complete servicing, tune-ups, and ongoing riding support so you always ride with peace of mind.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-[#1d2733] p-6 hover:border-[#77b32f]/50 transition"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#77b32f]/20 text-[#9ee04d] ring-1 ring-[#77b32f]/35">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* REAL VERIFIED REVIEWS */}
      <section
        id="reviews"
        className="border-y border-white/10 bg-[#1a232d] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400" />
                ))}
                <span className="ml-2 text-xs font-bold text-white">
                  4.9 / 5 Verified Google Reviews
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Loved by Bangalore E-Bike Riders
              </h2>
            </div>
            <button
              type="button"
              onClick={() => scrollToFormWithBike()}
              className="inline-flex items-center gap-2 rounded-xl border border-[#77b32f]/40 bg-[#77b32f]/15 px-4 py-2.5 text-xs font-bold text-[#a7df62] hover:bg-[#77b32f]/25 transition cursor-pointer"
            >
              Experience It Yourself — Book Test Ride
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CUSTOMER_REVIEWS.map((review) => (
              <div
                key={review.name}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#263240]/75 p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-100">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#77b32f]/20 font-display text-sm font-bold text-[#a7df62]">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{review.name}</p>
                    <p className="text-xs text-slate-400">{review.bike}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#9ee04d]">
            Quick Answers
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#1d2733]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white hover:bg-white/[0.03] transition cursor-pointer sm:text-base"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#8ccf3c] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-slate-300">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA + STORE LOCATION CARD (No External Links) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#77b32f]/35 bg-gradient-to-r from-[#77b32f]/20 via-[#263240] to-[#1d2733] p-7 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                Ready to Feel the Electric Rush?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Don&apos;t guess from online specs — test ride the T-Rex Air, Legend 07,
                Hero Lectro Y3/Y5, Ranger, or Viper in person and grab our exclusive
                store-only accessories offer.
              </p>
              <button
                type="button"
                onClick={() => scrollToFormWithBike()}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#77b32f] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#77b32f]/25 hover:bg-[#86c738] transition cursor-pointer"
              >
                Book My Free Test Ride Now
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-white/12 bg-[#161e27]/90 p-5 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#9ee04d]">
                Visit Our Experience Store
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                The Ebike Store — Whitefield, Bangalore
              </h3>
              <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-300">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8ccf3c]" />
                  <span>
                    3G Crimson Layout, FCI Main Road, Channasandra, Whitefield
                    (Above Meals King Restaurant), Bangalore – 560067
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#8ccf3c]" />
                  <span>Open All Days · Test Rides Available Daily</span>
                </p>
              </div>
              <p className="mt-3 inline-block rounded-lg bg-[#263240] px-2.5 py-1 text-[11px] text-slate-300">
                Indiranagar Store — Opening Soon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Brand Footer (Zero External Links) */}
      <footer className="border-t border-white/10 bg-[#121820] py-8 text-center text-xs text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-4">
          <div className="mb-3 rounded-xl bg-white px-3.5 py-2 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="EbykeShop"
              className="h-7 w-auto object-contain"
            />
          </div>
          <p className="font-medium text-slate-300">
            EbykeShop Bangalore · Authorized Multi-Brand Electric Bicycle Store
          </p>
          <p className="mt-1 text-slate-500">
            © {new Date().getFullYear()} EbykeShop. All rights reserved. Prices &amp; offers subject to in-store availability.
          </p>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#161e27]/95 p-3 backdrop-blur-xl md:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollToFormWithBike()}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#77b32f] py-3 text-sm font-bold text-white shadow-lg shadow-[#77b32f]/25"
          >
            Book Free Test Ride
            <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href="#models"
            className="rounded-xl border border-white/15 bg-[#263240] px-4 py-3 text-sm font-semibold text-white"
          >
            8 Bikes
          </a>
        </div>
      </div>

      {/* Quick-View Spec Modal */}
      <BikeModal
        bike={modalBike}
        onClose={() => setModalBike(null)}
        onSelectForRide={(bike) =>
          scrollToFormWithBike(`${bike.brand} ${bike.name}`)
        }
      />
    </div>
  );
}
