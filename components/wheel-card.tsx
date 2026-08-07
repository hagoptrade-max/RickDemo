"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { formatUSD } from "@/lib/utils";
import type { Wheel } from "@/lib/data";

export function WheelCard({ wheel }: { wheel: Wheel }) {
  return (
    <Link
      href={`/product/${wheel.id}`}
      className="group card card-hover block"
    >
      {/* Image with subtle rotation on hover */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-black/40 z-10 pointer-events-none" />
        <Image
          src={wheel.image}
          alt={`${wheel.brand} ${wheel.model}`}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] group-hover:rotate-[6deg]"
        />

        {/* Tags */}
        {wheel.tags && (
          <div className="absolute top-4 left-4 z-20 flex gap-1.5">
            {wheel.tags.slice(0, 2).map((t) => (
              <span
                key={t}
                className="text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-black/50 backdrop-blur border border-white/15 text-white/85"
              >
                {t === "new"
                  ? "New"
                  : t === "sale"
                  ? "Sale"
                  : t === "forged"
                  ? "Forged"
                  : "In Stock"}
              </span>
            ))}
          </div>
        )}

        {/* Corner size */}
        <div className="absolute top-4 right-4 z-20 h-9 w-9 rounded-full glass flex items-center justify-center text-[11px] font-medium">
          {wheel.size}
        </div>

        {/* Bottom overlay */}
        <div className="absolute inset-x-4 bottom-4 z-20 flex items-center justify-between opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
          <span className="text-xs text-white/70">{wheel.finish}</span>
          <span className="inline-flex items-center gap-1 text-xs text-white">
            View Details
            <ArrowRight size={12} />
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 pt-5 flex items-start justify-between gap-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-white/40">
            {wheel.brand}
          </div>
          <div className="mt-1 text-lg font-medium tracking-tight">
            {wheel.model}
          </div>
          <div className="mt-1 inline-flex items-center gap-1 text-xs text-white/60">
            <Star size={11} className="fill-white/80 stroke-none" />
            <span>{wheel.rating.toFixed(1)}</span>
            <span className="text-white/30">·</span>
            <span>{wheel.reviews} reviews</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-[0.18em] text-white/40">
            Starting at
          </div>
          <div className="mt-1 font-display text-lg font-semibold">
            {formatUSD(wheel.price)}
          </div>
        </div>
      </div>
    </Link>
  );
}
