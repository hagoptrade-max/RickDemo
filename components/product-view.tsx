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
  Phone,
  Share2,
  Plus,
  Minus,
  ArrowRight,
  Check,
  ChevronRight,
} from "lucide-react";
import { WheelCard } from "./wheel-card";
import { wheels } from "@/lib/data";
import { formatUSD } from "@/lib/utils";

type Variant = "wheel" | "tire" | "accessory";

const finishes = [
  { name: "Polished", color: "#dcdcdc" },
  { name: "Gloss Black", color: "#0a0a0b" },
  { name: "Satin Bronze", color: "#8a6a3d" },
  { name: "Matte Anthracite", color: "#3f4348" },
];

const sizes = ["18\"", "20\"", "20×10", "22×12", "24×14"];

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
  const [activeSize, setActiveSize] = useState(
    sizes.indexOf(size) >= 0 ? sizes.indexOf(size) : 2
  );
  const [quantity, setQuantity] = useState(variant === "accessory" ? 1 : 4);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const total = price * quantity;
  const monthly = Math.round(total / 12);

  const category =
    variant === "wheel" ? "Wheels" : variant === "tire" ? "Tires" : "Accessories";
  const categoryHref =
    variant === "wheel"
      ? "/wheels"
      : variant === "tire"
      ? "/tires"
      : "/accessories";

  return (
    <>
      {/* Breadcrumbs */}
      <div className="bg-bone-200 border-b-2 border-coal-900">
        <div className="container-x py-3 text-[11px] uppercase tracking-widest font-bold text-coal-600 flex items-center gap-2">
          <Link href="/" className="hover:text-coal-950">
            Home
          </Link>
          <ChevronRight size={12} />
          <Link href={categoryHref} className="hover:text-coal-950">
            {category}
          </Link>
          <ChevronRight size={12} />
          <span className="text-coal-950">
            {brand} {model}
          </span>
        </div>
      </div>

      <section className="container-x py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-square card-rugged overflow-hidden"
            >
              <Image
                src={image}
                alt={`${brand} ${model}`}
                fill
                priority
                sizes="(max-width:1024px) 100vw, 55vw"
                className="object-cover"
              />
              {/* 360 badge */}
              <div className="absolute top-5 left-5 badge bg-bone-50 text-coal-950 border-2 border-coal-900 gap-2">
                <RotateCcw size={13} className="stroke-[2.5]" />
                360° View
              </div>
              {tags && tags.length > 0 && (
                <div className="absolute top-5 right-5 flex flex-col gap-2 items-end">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="badge bg-coal-950 text-bone-100 uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                <span className="badge bg-flag-blue text-bone-50">
                  In Stock · Ships Same Day
                </span>
                <div className="flex gap-2">
                  <button className="h-11 w-11 bg-bone-50 border-2 border-coal-900 rounded-md flex items-center justify-center text-coal-900 hover:bg-bone-100 transition-colors">
                    <Heart size={16} />
                  </button>
                  <button className="h-11 w-11 bg-bone-50 border-2 border-coal-900 rounded-md flex items-center justify-center text-coal-900 hover:bg-bone-100 transition-colors">
                    <Share2 size={16} />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Thumbnails */}
            <div className="mt-3 grid grid-cols-5 gap-3">
              {[
                image,
                "https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1544378730-6d7166b8d1f3?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1626668893632-6f3a4466d109?auto=format&fit=crop&w=800&q=80",
              ].map((src, i) => (
                <button
                  key={i}
                  className={`relative aspect-square rounded-md overflow-hidden border-2 transition-colors ${
                    i === 0 ? "border-coal-950" : "border-coal-900/25 hover:border-coal-900"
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
              transition={{ duration: 0.7 }}
            >
              <div className="text-[11px] uppercase tracking-widest font-bold text-barn">
                {brand} · {subtitle}
              </div>
              <h1 className="h-display text-4xl md:text-5xl mt-3 text-coal-950 leading-none">
                {model}
              </h1>

              <div className="mt-4 flex items-center gap-2">
                <div className="flex items-center gap-0.5 text-amber text-lg">
                  {"★★★★★".split("").map((s, i) => (
                    <span
                      key={i}
                      className={
                        i < Math.round(rating) ? "text-amber" : "text-coal-300"
                      }
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <span className="text-sm text-coal-600 font-medium">
                  {rating.toFixed(1)} · {reviews.toLocaleString()} verified reviews
                </span>
              </div>

              <div className="mt-6 divider-dashed" />

              <div className="mt-6 flex items-baseline gap-3">
                <div className="h-display text-4xl text-coal-950">
                  {formatUSD(price)}
                </div>
                <span className="text-sm text-coal-500 font-medium">
                  per {variant === "wheel" ? "wheel" : variant === "tire" ? "tire" : "unit"}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                <span className="badge bg-amber text-coal-950">0% APR</span>
                <span className="text-coal-600">
                  or <span className="font-bold text-coal-950">{formatUSD(monthly)}</span>/mo · Klarna, Affirm, Snap
                </span>
              </div>

              {variant === "wheel" && (
                <div className="mt-8">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-[11px] uppercase tracking-widest text-barn font-bold">
                      Finish
                    </div>
                    <div className="text-sm text-coal-900 font-bold">
                      {finishes[activeFinish].name}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {finishes.map((f, i) => (
                      <button
                        key={f.name}
                        onClick={() => setActiveFinish(i)}
                        aria-label={f.name}
                        className={`h-12 w-12 rounded-sm border-2 transition-all ${
                          activeFinish === i
                            ? "border-coal-950 shadow-[0_0_0_3px_rgba(161,40,40,0.25)]"
                            : "border-coal-900/25 hover:border-coal-900"
                        }`}
                        style={{ background: f.color }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {variant !== "accessory" && (
                <div className="mt-8">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-[11px] uppercase tracking-widest text-barn font-bold">
                      Size
                    </div>
                    <button className="text-xs font-bold uppercase tracking-widest text-coal-500 hover:text-coal-950">
                      Sizing Guide
                    </button>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {sizes.map((s, i) => (
                      <button
                        key={s}
                        onClick={() => setActiveSize(i)}
                        className={`py-3 rounded-md text-[13px] font-bold uppercase tracking-widest border-2 transition-colors ${
                          activeSize === i
                            ? "bg-coal-950 text-bone-50 border-coal-950"
                            : "text-coal-900 border-coal-900/25 hover:border-coal-900"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity + add */}
              <div className="mt-8 flex items-stretch gap-3">
                <div className="flex items-center gap-1 rounded-md border-2 border-coal-900 bg-bone-50 px-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-10 w-10 rounded-md hover:bg-bone-200 flex items-center justify-center"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-10 w-10 rounded-md hover:bg-bone-200 flex items-center justify-center"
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

              <a
                href="tel:9725550187"
                className="mt-3 w-full btn-outline group"
              >
                <Phone size={14} className="stroke-[2.5]" />
                Talk to a Real Person — (972) 555-0187
              </a>

              {/* Perks strip */}
              <div className="mt-6 grid grid-cols-3 gap-2">
                {[
                  { icon: Truck, label: "Free Shipping" },
                  { icon: Wrench, label: "Free Mounting" },
                  { icon: ShieldCheck, label: "5-Yr Warranty" },
                ].map((p, i) => (
                  <div
                    key={i}
                    className="rounded-md border-2 border-coal-900/20 bg-bone-50 p-3 flex flex-col items-center gap-2 text-center"
                  >
                    <p.icon size={16} className="text-barn stroke-[2.5]" />
                    <span className="text-[11px] text-coal-900 font-bold uppercase tracking-widest">
                      {p.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Fitment card */}
              {variant !== "accessory" && (
                <div className="mt-8 rounded-md border-2 border-coal-900 bg-coal-950 text-bone-100 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="h-9 w-9 bg-amber-light text-coal-950 rounded-sm flex items-center justify-center font-bold text-lg">
                      ★
                    </span>
                    <div className="text-[11px] uppercase tracking-widest font-bold text-amber-light">
                      Guaranteed Fitment
                    </div>
                  </div>
                  <div className="text-sm text-bone-100">
                    Verified for <b>2017–2026 Ford F-350 Super Duty</b> (single
                    rear wheel). Free returns if it doesn't fit.
                  </div>
                  <Link
                    href="/vehicle-finder"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-amber-light hover:text-bone-50 group"
                  >
                    Check My Truck
                    <ArrowRight
                      size={13}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              )}

              {/* Specs */}
              <div className="mt-6 rounded-md border-2 border-coal-900/20 bg-bone-50 p-6">
                <div className="text-[11px] uppercase tracking-widest font-bold text-barn mb-4">
                  Specifications
                </div>
                <dl className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
                  {specsFor(variant, size).map((s) => (
                    <div
                      key={s.label}
                      className="flex justify-between border-b border-coal-900/10 pb-2"
                    >
                      <dt className="text-coal-500">{s.label}</dt>
                      <dd className="text-coal-950 font-bold">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="py-16 md:py-24 bg-bone-200">
        <div className="container-x">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="kicker mb-2">
                <span>★</span> You Might Also Like
              </p>
              <h2 className="h-display text-3xl md:text-4xl">
                Guys who bought this also picked up…
              </h2>
            </div>
            <Link
              href="/wheels"
              className="text-sm font-bold uppercase tracking-widest text-barn hover:text-coal-950 inline-flex items-center gap-1"
            >
              View All <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {wheels
              .filter((w) => w.id !== id)
              .slice(0, 4)
              .map((w) => (
                <WheelCard key={w.id} wheel={w} />
              ))}
          </div>
        </div>
      </section>

      {/* Sticky add-to-cart */}
      <div
        className={`fixed inset-x-0 bottom-4 z-40 pointer-events-none transition-all duration-300 ${
          showSticky ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="container-x">
          <div className="mx-auto max-w-3xl pointer-events-auto bg-coal-950 text-bone-100 border-2 border-amber rounded-md p-2 pl-3 flex items-center gap-4 shadow-stamp">
            <div className="relative h-11 w-11 rounded-sm overflow-hidden shrink-0 border border-bone-100/20">
              <Image src={image} alt="" fill sizes="44px" className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] uppercase tracking-widest text-amber-light font-bold">
                {brand}
              </div>
              <div className="text-sm font-bold truncate text-bone-50">
                {model} · {sizes[activeSize]}
              </div>
            </div>
            <div className="hidden sm:block h-display text-xl text-bone-50">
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

function specsFor(variant: Variant, size: string) {
  if (variant === "wheel") {
    return [
      { label: "Diameter", value: size },
      { label: "Width", value: "10J" },
      { label: "Bolt Pattern", value: "8x180" },
      { label: "Offset", value: "-25mm" },
      { label: "Hub Bore", value: "124.2mm" },
      { label: "Load Rating", value: "3,650 lb" },
      { label: "Construction", value: "Cast Aluminum" },
      { label: "Country", value: "USA" },
    ];
  }
  if (variant === "tire") {
    return [
      { label: "Size", value: size },
      { label: "Load Range", value: "E · 10-ply" },
      { label: "Load Index", value: "121/118" },
      { label: "Speed Rating", value: "R (106 mph)" },
      { label: "Tread Depth", value: "17/32\"" },
      { label: "Season", value: "All-Terrain" },
      { label: "Warranty", value: "50,000 mi" },
      { label: "Made In", value: "USA" },
    ];
  }
  return [
    { label: "Rated Capacity", value: "7,000 lb" },
    { label: "Handle Length", value: '48"' },
    { label: "Material", value: "Cast Steel" },
    { label: "Weight", value: "30 lb" },
    { label: "Finish", value: "Black Powder Coat" },
    { label: "Warranty", value: "Lifetime" },
    { label: "Country", value: "USA" },
    { label: "Since", value: "1905" },
  ];
}
