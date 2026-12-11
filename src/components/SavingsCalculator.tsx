"use client";

import React, { useState } from "react";
import { Fuel, Zap, TrendingDown, ArrowRight } from "lucide-react";

interface SavingsCalculatorProps {
  onCtaClick: () => void;
}

export default function SavingsCalculator({ onCtaClick }: SavingsCalculatorProps) {
  const [dailyKm, setDailyKm] = useState(20);

  const monthlyKm = dailyKm * 26;
  const petrolMonthly = Math.round(monthlyKm * 2.57);
  const electricMonthly = Math.max(25, Math.round(monthlyKm * 0.08));
  const monthlySavings = petrolMonthly - electricMonthly;
  const yearlySavings = monthlySavings * 12;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-[#77b32f]/25 bg-gradient-to-br from-[#263240] via-[#1d2733] to-[#19261b] p-6 sm:p-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#77b32f]/40 bg-[#77b32f]/15 px-3 py-1 text-xs font-semibold text-[#a7df62]">
              <TrendingDown className="h-3.5 w-3.5" />
              Petrol vs Electric Calculator
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Your E-Bike Pays for Itself in Months
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Slide your average daily Bangalore commute below to see how much you
              save on fuel every year by switching to an electric bicycle.
            </p>

            <div className="mt-7">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-200">Daily Commute Distance</span>
                <span className="rounded-lg bg-[#77b32f]/20 px-3 py-1 font-display text-lg font-bold text-[#a7df62]">
                  {dailyKm} km / day
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={50}
                step={5}
                value={dailyKm}
                onChange={(e) => setDailyKm(Number(e.target.value))}
                aria-label="Daily commute distance in kilometers"
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#161e27] accent-[#77b32f]"
              />
              <div className="mt-2 flex justify-between text-[11px] text-slate-400">
                <span>5 km</span>
                <span>20 km</span>
                <span>35 km</span>
                <span>50 km</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#161e27]/80 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-rose-300">
                  <Fuel className="h-4 w-4" />
                  Petrol / Auto Cost
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-white">
                  ₹{petrolMonthly.toLocaleString("en-IN")}
                  <span className="text-xs font-normal text-slate-400"> /mo</span>
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  ~{monthlyKm} km/month in city traffic
                </p>
              </div>

              <div className="rounded-2xl border border-[#77b32f]/35 bg-[#77b32f]/15 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#a7df62]">
                  <Zap className="h-4 w-4" />
                  E-Bicycle Charging
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-[#a7df62]">
                  ₹{electricMonthly.toLocaleString("en-IN")}
                  <span className="text-xs font-normal text-[#c5eb94]/80"> /mo</span>
                </p>
                <p className="mt-1 text-xs text-[#c5eb94]/80">
                  Just ₹3–₹5 per full charge
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#77b32f]/40 bg-[#77b32f]/15 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a7df62]">
                  Estimated Yearly Savings
                </p>
                <p className="mt-1 font-display text-3xl font-bold text-white">
                  ₹{yearlySavings.toLocaleString("en-IN")}
                  <span className="text-sm font-medium text-[#a7df62]"> /year</span>
                </p>
              </div>
              <button
                type="button"
                onClick={onCtaClick}
                className="inline-flex items-center gap-2 rounded-xl bg-[#77b32f] px-5 py-3 text-sm font-bold text-white hover:bg-[#86c738] transition cursor-pointer shrink-0"
              >
                Start Saving Now
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
