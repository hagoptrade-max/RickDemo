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
      className="group card-rugged card-rugged-hover block"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-bone-100 to-bone-200 border-b-2 border-coal-900">
        <div className="absolute inset-0 stars-band opacity-20" />
        <Image
          src={wheel.image}
          alt={`${wheel.brand} ${wheel.model}`}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-contain object-center p-6 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] group-hover:rotate-[45deg]"
        />

        {/* Tags */}
        {wheel.tags && wheel.tags.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
            {wheel.tags.slice(0, 2).map((t) => {
              const map: Record<string, { bg: string; label: string }> = {
                new: { bg: "bg-barn text-bone-50", label: "New" },
                sale: { bg: "bg-amber text-coal-950", label: "Sale" },
                usa: { bg: "bg-flag-blue text-bone-50", label: "★ USA" },
                "in-stock": { bg: "bg-coal-950 text-bone-100", label: "In Stock" },
                bestseller: { bg: "bg-amber-dark text-bone-50", label: "Bestseller" },
              };
              const m = map[t];
              return (
                <span key={t} className={`badge ${m.bg}`}>
                  {m.label}
                </span>
              );
            })}
          </div>
        )}

        {/* Size stamp */}
        <div className="absolute top-3 right-3 bg-bone-50 border-2 border-coal-950 rounded-sm px-2 py-1 text-[11px] font-bold uppercase tracking-widest text-coal-950">
          {wheel.size}
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="text-[10px] uppercase tracking-widest text-barn font-bold">
          {wheel.brand}
        </div>
        <h3 className="mt-1 h-display text-2xl text-coal-950 leading-tight">
          {wheel.model}
        </h3>
        <div className="mt-1 text-sm text-coal-600">{wheel.finish}</div>

        <div className="mt-4 flex items-center gap-1.5 text-xs">
          <div className="flex items-center gap-0.5 text-amber">
            {"★★★★★".split("").map((s, i) => (
              <span
                key={i}
                className={
                  i < Math.round(wheel.rating)
                    ? "text-amber"
                    : "text-coal-300"
                }
              >
                {s}
              </span>
            ))}
          </div>
          <span className="text-coal-600 font-medium">
            {wheel.rating.toFixed(1)} · {wheel.reviews.toLocaleString()} reviews
          </span>
        </div>

        <div className="mt-5 divider-dashed" />

        <div className="mt-4 flex items-end justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-coal-500 font-bold">
              Starting at
            </div>
            <div className="h-display text-2xl text-coal-950">
              {formatUSD(wheel.price)}
              <span className="text-sm text-coal-500 font-sans font-medium">
                /wheel
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-barn group-hover:text-coal-950 transition-colors">
            View
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
