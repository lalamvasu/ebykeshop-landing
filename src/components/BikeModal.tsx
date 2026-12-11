"use client";

import React, { useState } from "react";
import { X, BatteryCharging, Gauge, Cog, Zap, Check, ArrowRight } from "lucide-react";
import type { BikeModel } from "@/data/bikes";

interface BikeModalProps {
  bike: BikeModel | null;
  onClose: () => void;
  onSelectForRide: (bike: BikeModel) => void;
}

export default function BikeModal({
  bike,
  onClose,
  onSelectForRide,
}: BikeModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!bike) return null;

  const images = bike.gallery.length > 0 ? bike.gallery : [bike.image];
  const currentImage = images[activeImageIdx] || bike.image;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161e27]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${bike.brand} ${bike.name} specifications`}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#1d2733] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#263240] text-slate-200 ring-1 ring-white/15 hover:bg-white hover:text-[#263240] transition cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-0 md:grid-cols-12">
          {/* Left Gallery */}
          <div className="flex flex-col justify-between bg-white p-6 md:col-span-5">
            <div>
              <span className="inline-block rounded-full bg-[#263240] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9ee04d]">
                {bike.brand}
              </span>
              <div className="mt-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-slate-50 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentImage}
                  alt={`${bike.brand} ${bike.name}`}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex items-center justify-center gap-2">
                {images.map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`h-14 w-14 overflow-hidden rounded-xl border-2 bg-slate-50 p-1 transition cursor-pointer ${
                      idx === activeImageIdx
                        ? "border-[#77b32f]"
                        : "border-slate-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imgUrl}
                      alt={`${bike.name} view ${idx + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Details */}
          <div className="p-6 sm:p-7 md:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#77b32f]/35 bg-[#77b32f]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#a7df62]">
                {bike.badge}
              </span>
              <span className="text-xs text-slate-400">In Stock · Bangalore</span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              {bike.brand} {bike.name}
            </h3>
            <p className="mt-1 text-sm text-slate-300">{bike.tagline}</p>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-white">
                ₹{bike.price.toLocaleString("en-IN")}
              </span>
              {bike.mrp && (
                <span className="text-sm text-slate-400 line-through">
                  ₹{bike.mrp.toLocaleString("en-IN")}
                </span>
              )}
              <span className="text-xs font-medium text-[#9ee04d]">
                EMI from ₹{bike.emiPerMonth.toLocaleString("en-IN")}/mo
              </span>
            </div>

            {/* Key 4 Highlights */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#161e27] p-2.5">
                <BatteryCharging className="h-4 w-4 text-[#8ccf3c] shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">Battery</p>
                  <p className="text-xs font-semibold text-white">{bike.highlights.battery}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#161e27] p-2.5">
                <Gauge className="h-4 w-4 text-[#8ccf3c] shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">Range</p>
                  <p className="text-xs font-semibold text-white">{bike.highlights.range}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#161e27] p-2.5">
                <Cog className="h-4 w-4 text-[#8ccf3c] shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">Drivetrain</p>
                  <p className="text-xs font-semibold text-white">{bike.highlights.gears}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#161e27] p-2.5">
                <Zap className="h-4 w-4 text-[#8ccf3c] shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">Motor</p>
                  <p className="text-xs font-semibold text-white">{bike.highlights.motor}</p>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <ul className="mt-5 space-y-2">
              {bike.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-xs text-slate-200">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8ccf3c]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {/* Full Spec Table */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-[#161e27] p-3.5">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Technical Specifications
              </p>
              <div className="divide-y divide-white/5 text-xs">
                {bike.specs.map((row) => (
                  <div key={row.label} className="flex justify-between gap-4 py-1.5">
                    <span className="text-slate-400">{row.label}</span>
                    <span className="text-right font-medium text-slate-100">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              type="button"
              onClick={() => onSelectForRide(bike)}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#77b32f] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#86c738] transition cursor-pointer"
            >
              Book Free Test Ride for {bike.name}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
