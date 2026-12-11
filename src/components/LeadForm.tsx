"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Phone,
  User,
  MapPin,
  Bike,
  ArrowRight,
  Loader2,
  Gift,
} from "lucide-react";
import { BIKE_MODELS } from "@/data/bikes";

interface LeadFormProps {
  selectedBike: string;
  onBikeChange: (bikeName: string) => void;
  highlighted: boolean;
}

export default function LeadForm({
  selectedBike,
  onBikeChange,
  highlighted,
}: LeadFormProps) {
  const [intent, setIntent] = useState<"Free Test Ride" | "Get Best Price Offer">(
    "Free Test Ride"
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    name: string;
    bikeModel: string;
    intent: string;
  } | null>(null);

  useEffect(() => {
    if (selectedBike && confirmation) {
      setConfirmation(null);
    }
  }, [selectedBike, confirmation]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const cleanPhone = phone.replace(/\D/g, "");
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          bikeModel: selectedBike || "Not sure — Help me choose",
          intent,
          area: area.trim() || "Bangalore",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your request. Please try again.");
      } else {
        setConfirmation({
          referenceId: data.referenceId,
          name: name.trim(),
          bikeModel: selectedBike || "Best-fit E-Bicycle",
          intent,
        });
      }
    } catch {
      setError("Network issue. Please try submitting again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      id="book-ride"
      className={`relative rounded-3xl border bg-[#1d2733]/95 p-6 sm:p-8 shadow-2xl backdrop-blur-xl transition-all duration-300 ${
        highlighted
          ? "border-[#77b32f] form-highlight"
          : "border-white/12"
      }`}
    >
      {/* Top Offer Ribbon */}
      <div className="mb-5 flex items-center justify-between gap-2 rounded-xl border border-[#77b32f]/35 bg-[#77b32f]/15 px-3.5 py-2.5 text-xs font-medium text-[#c5eb94]">
        <span className="flex items-center gap-2">
          <Gift className="h-4 w-4 shrink-0 text-[#8ccf3c]" />
          <span>Unlock Free Accessories + Same-Day Bangalore Delivery</span>
        </span>
      </div>

      {confirmation ? (
        <div className="py-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#77b32f]/20 text-[#8ccf3c] ring-1 ring-[#77b32f]/40">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#8ccf3c]">
            Request Confirmed · {confirmation.referenceId}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-white">
            Thank you, {confirmation.name}!
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Your <span className="font-semibold text-white">{confirmation.intent}</span>{" "}
            request for{" "}
            <span className="font-semibold text-[#a7df62]">
              {confirmation.bikeModel}
            </span>{" "}
            is locked in. Our Whitefield E-Bike specialist will call you within{" "}
            <span className="font-semibold text-white">15 minutes</span> with the
            best store offer and test-ride slot.
          </p>

          <div className="mt-6 rounded-2xl border border-white/10 bg-[#161e27] p-4 text-left text-xs text-slate-300 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-400">Reference ID</span>
              <span className="font-mono font-semibold text-white">
                {confirmation.referenceId}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Selected Model</span>
              <span className="font-semibold text-[#a7df62]">
                {confirmation.bikeModel}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Store Location</span>
              <span className="font-medium text-white">Whitefield, Bangalore</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setName("");
              setPhone("");
              setArea("");
            }}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition cursor-pointer"
          >
            Inquire About Another Model
          </button>
        </div>
      ) : (
        <>
          <div className="mb-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white">
              Book Your Free Test Ride
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Get an instant callback in 15 mins with exclusive store-only offers &amp; EMI plans.
            </p>
          </div>

          {/* Intent Switcher */}
          <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#161e27] p-1 ring-1 ring-white/10">
            {(["Free Test Ride", "Get Best Price Offer"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setIntent(tab)}
                className={`rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                  intent === tab
                    ? "bg-[#77b32f] text-white shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label
                htmlFor="lead-name"
                className="mb-1.5 block text-xs font-semibold text-slate-200"
              >
                Full Name *
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="lead-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-white/15 bg-[#161e27] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-[#77b32f] focus:ring-2 focus:ring-[#77b32f]/25 transition"
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div>
              <label
                htmlFor="lead-phone"
                className="mb-1.5 block text-xs font-semibold text-slate-200"
              >
                Mobile Number (WhatsApp / Call) *
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 flex items-center gap-1.5 text-sm font-semibold text-slate-300">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  +91
                </span>
                <input
                  id="lead-phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  maxLength={12}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  className="w-full rounded-xl border border-white/15 bg-[#161e27] py-3 pl-16 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-[#77b32f] focus:ring-2 focus:ring-[#77b32f]/25 transition"
                />
              </div>
            </div>

            {/* Preferred Model */}
            <div>
              <label
                htmlFor="lead-bike"
                className="mb-1.5 block text-xs font-semibold text-slate-200"
              >
                Preferred E-Bicycle
              </label>
              <div className="relative">
                <Bike className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8ccf3c]" />
                <select
                  id="lead-bike"
                  value={selectedBike}
                  onChange={(e) => onBikeChange(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-white/15 bg-[#161e27] py-3 pl-10 pr-9 text-sm font-medium text-white outline-none focus:border-[#77b32f] focus:ring-2 focus:ring-[#77b32f]/25 transition"
                >
                  <option value="Not sure — Help me choose">
                    Not sure — Help me pick the best model
                  </option>
                  {BIKE_MODELS.map((bike) => (
                    <option key={bike.id} value={`${bike.brand} ${bike.name}`}>
                      {bike.brand} {bike.name} — ₹{bike.price.toLocaleString("en-IN")}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                  ▼
                </span>
              </div>
            </div>

            {/* Bangalore Locality */}
            <div>
              <label
                htmlFor="lead-area"
                className="mb-1.5 block text-xs font-semibold text-slate-200"
              >
                Your Area in Bangalore
              </label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="lead-area"
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. Whitefield, Indiranagar, HSR, Marathahalli"
                  className="w-full rounded-xl border border-white/15 bg-[#161e27] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-[#77b32f] focus:ring-2 focus:ring-[#77b32f]/25 transition"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#77b32f] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#77b32f]/25 hover:bg-[#86c738] active:scale-[0.99] disabled:opacity-60 transition cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  {intent === "Free Test Ride"
                    ? "Confirm Free Test Ride"
                    : "Unlock Best Store Price"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-4 pt-1 text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#8ccf3c]" />
                No spam · 100% Free
              </span>
              <span>•</span>
              <span>Callback in 15 mins</span>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
