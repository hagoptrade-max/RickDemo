"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  RotateCcw,
  ShieldCheck,
  Truck,
  Wrench,
  Star,
  Share2,
  Plus,
  Minus,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { WheelCard } from "./wheel-card";
import { wheels } from "@/lib/data";
import { formatUSD } from "@/lib/utils";

type Variant = "wheel" | "tire";

const finishes = [
  { name: "Satin Bronze", color: "#8a6a3d" },
  { name: "Gloss Black", color: "#0a0a0b" },
  { name: "Titanium", color: "#8b8f96" },
  { name: "Diamond Cut", color: "#d9d9d9" },
];

const sizes = ["18\"", "19\"", "20\"", "21\"", "22\""];

export function ProductView({
  variant,
  id,
  brand,
  model,
  subtitle,
  size,
  price,
  rating,
  reviews,
  image,
  tags,
}: {
  variant: Variant;
  id: string;
  brand: string;
  model: string;
  subtitle: string;
  size: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  tags?: string[];
}) {
  const [activeFinish, setActiveFinish] = useState(0);
  const [activeSize, setActiveSize] = useState(sizes.indexOf(size) >= 0 ? sizes.indexOf(size) : 2);
  const [quantity, setQuantity] = useState(4);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const total = price * quantity;
  const monthly = Math.round(total / 12);

  return (
    <>
      <div className="pt-32 md:pt-40" />

      <section className="container-x pb-16">
        {/* Breadcrumbs */}
        <nav className="text-xs text-white/50 uppercase tracking-[0.2em] mb-8">
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="mx-3 text-white/25">/</span>
          <Link
            href={variant === "wheel" ? "/wheels" : "/tires"}
            className="hover:text-white"
          >
            {variant === "wheel" ? "Wheels" : "Tires"}
          </Link>
          <span className="mx-3 text-white/25">/</span>
          <span className="text-white/80">{brand} {model}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square rounded-[2rem] overflow-hidden card"
            >
              <Image
                src={image}
                alt={`${brand} ${model}`}
                fill
                priority
                sizes="(max-width:1024px) 100vw, 55vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />

              {/* 360° badge */}
              <div className="absolute top-6 left-6 glass px-4 py-2 rounded-full flex items-center gap-2 text-xs">
                <RotateCcw size={13} />
                360° View
              </div>

              {/* Tags */}
              {tags && tags.length > 0 && (
                <div className="absolute top-6 right-6 flex gap-2">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="glass-strong px-3 py-1.5 rounded-full text-[10px] uppercase tracking-[0.2em]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {/* Bottom actions */}
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
                <div className="glass px-4 py-2 rounded-full text-xs">
                  Live inventory · In stock
                </div>
                <div className="flex gap-2">
                  <button className="h-10 w-10 rounded-full glass-strong flex items-center justify-center hover:bg-white/[0.1] transition-colors">
                    <Heart size={15} />
                  </button>
                  <button className="h-10 w-10 rounded-full glass-strong flex items-center justify-center hover:bg-white/[0.1] transition-colors">
                    <Share2 size={15} />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Thumbnails */}
            <div className="mt-4 grid grid-cols-5 gap-3">
              {[
                image,
                "https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1544378730-6d7166b8d1f3?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1626668893632-6f3a4466d109?auto=format&fit=crop&w=800&q=80",
              ].map((src, i) => (
                <button
                  key={i}
                  className={`relative aspect-square rounded-2xl overflow-hidden border transition-colors ${
                    i === 0 ? "border-white/40" : "border-white/[0.06] hover:border-white/25"
                  }`}
                >
                  <Image src={src} alt="" fill sizes="20vw" className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="text-[11px] uppercase tracking-[0.22em] text-white/50 mb-3">
                {brand} · {subtitle}
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight">
                {model}
              </h1>
              <div className="mt-4 flex items-center gap-2 text-sm text-white/70">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className={
                        i < Math.round(rating)
                          ? "fill-white/90 stroke-none"
                          : "fill-white/15 stroke-none"
                      }
                    />
                  ))}
                </div>
                <span>{rating.toFixed(1)}</span>
                <span className="text-white/40">·</span>
                <span>{reviews} reviews</span>
              </div>

              <div className="mt-8 flex items-baseline gap-3">
                <div className="font-display text-4xl font-semibold">
                  {formatUSD(price)}
                </div>
                <span className="text-white/50 text-sm">per wheel</span>
              </div>
              <div className="mt-2 text-sm text-white/60">
                or{" "}
                <span className="text-white">
                  {formatUSD(monthly)}
                </span>
                /mo with 0% financing
              </div>

              {/* Finish */}
              {variant === "wheel" && (
                <div className="mt-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-white/50">
                      Finish
                    </div>
                    <div className="text-sm text-white/80">
                      {finishes[activeFinish].name}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {finishes.map((f, i) => (
                      <button
                        key={f.name}
                        onClick={() => setActiveFinish(i)}
                        aria-label={f.name}
                        className={`h-11 w-11 rounded-full border-2 transition-all ${
                          activeFinish === i
                            ? "border-white shadow-[0_0_0_3px_rgba(255,255,255,0.1)]"
                            : "border-white/15 hover:border-white/40"
                        }`}
                        style={{ background: f.color }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/50">
                    Size
                  </div>
                  <button className="text-xs text-white/60 hover:text-white underline underline-offset-4">
                    Size guide
                  </button>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {sizes.map((s, i) => (
                    <button
                      key={s}
                      onClick={() => setActiveSize(i)}
                      className={`py-3 rounded-2xl text-sm border transition-colors ${
                        activeSize === i
                          ? "bg-white text-black border-white"
                          : "text-white/70 border-white/10 hover:border-white/25"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity + add */}
              <div className="mt-8 flex items-stretch gap-3">
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-10 w-10 rounded-full hover:bg-white/[0.06] flex items-center justify-center"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-10 w-10 rounded-full hover:bg-white/[0.06] flex items-center justify-center"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <button className="btn-primary flex-1 justify-center group">
                  Add to Cart · {formatUSD(total)}
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>
              </div>

              {/* Perks */}
              <div className="mt-6 grid grid-cols-3 gap-2">
                {[
                  { icon: Truck, label: "Free ship" },
                  { icon: Wrench, label: "Free mount" },
                  { icon: ShieldCheck, label: "Fitment ok" },
                ].map((p, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 flex flex-col items-center gap-2 text-center"
                  >
                    <p.icon size={16} className="text-white/70" />
                    <span className="text-[11px] text-white/70">{p.label}</span>
                  </div>
                ))}
              </div>

              {/* Specs */}
              <div className="mt-10 rounded-3xl border border-white/[0.08] p-6 bg-white/[0.02]">
                <div className="text-[11px] uppercase tracking-[0.22em] text-white/50 mb-4 flex items-center gap-2">
                  <Sparkles size={12} />
                  Specifications
                </div>
                <dl className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
                  {specsFor(variant, size).map((s) => (
                    <div key={s.label} className="flex justify-between border-b border-white/[0.05] pb-2">
                      <dt className="text-white/50">{s.label}</dt>
                      <dd className="text-white/90">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Fitment */}
              <div className="mt-6 rounded-3xl glass p-6">
                <div className="text-[11px] uppercase tracking-[0.22em] text-white/50 mb-2">
                  Vehicle Compatibility
                </div>
                <div className="text-sm text-white/80">
                  Verified for 2019+ BMW M3, M4, M5, and M-Sport packages.
                </div>
                <Link
                  href="/vehicle-finder"
                  className="mt-4 inline-flex items-center gap-2 text-sm text-white group"
                >
                  Confirm fit for your vehicle
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="container-x py-24">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display text-3xl md:text-4xl">
            You may also like
          </h2>
          <Link
            href="/wheels"
            className="text-sm text-white/70 hover:text-white inline-flex items-center gap-1"
          >
            View all <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wheels.filter((w) => w.id !== id).slice(0, 4).map((w) => (
            <WheelCard key={w.id} wheel={w} />
          ))}
        </div>
      </section>

      {/* Sticky add-to-cart */}
      <div
        className={`fixed inset-x-0 bottom-4 z-40 pointer-events-none transition-all duration-500 ${
          showSticky ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="container-x">
          <div className="mx-auto max-w-3xl pointer-events-auto glass-strong rounded-full p-2 pl-4 flex items-center gap-4 shadow-glass">
            <div className="relative h-11 w-11 rounded-full overflow-hidden shrink-0">
              <Image src={image} alt="" fill sizes="44px" className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                {brand}
              </div>
              <div className="text-sm font-medium truncate">{model} · {sizes[activeSize]}</div>
            </div>
            <div className="hidden sm:block font-display font-semibold">
              {formatUSD(total)}
            </div>
            <button className="btn-primary shrink-0">
              Add to Cart
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function specsFor(variant: "wheel" | "tire", size: string) {
  if (variant === "wheel") {
    return [
      { label: "Diameter", value: size },
      { label: "Width", value: "9.5J" },
      { label: "Offset", value: "+35mm" },
      { label: "Bolt Pattern", value: "5x120" },
      { label: "Hub Bore", value: "72.6mm" },
      { label: "Load Rating", value: "1,780 lb" },
      { label: "Construction", value: "Flow-forged" },
      { label: "Weight", value: "22.4 lb" },
    ];
  }
  return [
    { label: "Size", value: size },
    { label: "Speed Rating", value: "Y (186 mph)" },
    { label: "Load Index", value: "97" },
    { label: "Treadwear", value: "300 AA A" },
    { label: "Season", value: "Ultra-High Perf. Summer" },
    { label: "Tread Depth", value: "10/32\"" },
    { label: "Warranty", value: "30,000 mi" },
    { label: "Weight", value: "27 lb" },
  ];
}
