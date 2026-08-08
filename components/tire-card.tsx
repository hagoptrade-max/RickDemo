"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatUSD } from "@/lib/utils";
import type { Tire } from "@/lib/data";

const typeLabels: Record<Tire["type"], string> = {
  "all-terrain": "All-Terrain",
  "mud-terrain": "Mud-Terrain",
  highway: "Highway",
  commercial: "Commercial",
};

export function TireCard({ tire }: { tire: Tire }) {
  return (
    <Link
      href={`/product/${tire.id}`}
      className="group card-rugged card-rugged-hover block"
    >
      <div className="relative aspect-square overflow-hidden border-b-2 border-coal-900">
        <Image
          src={tire.image}
          alt={`${tire.brand} ${tire.model}`}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coal-950/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 badge bg-coal-950 text-bone-50">
          {typeLabels[tire.type]}
        </div>
        <div className="absolute top-3 right-3 bg-bone-50 border-2 border-coal-950 rounded-sm px-2 py-1 text-[11px] font-bold text-coal-950">
          {tire.size}
        </div>
      </div>

      <div className="p-5">
        <div className="text-[10px] uppercase tracking-widest text-barn font-bold">
          {tire.brand}
        </div>
        <h3 className="mt-1 h-display text-2xl text-coal-950 leading-tight">
          {tire.model}
        </h3>

        <div className="mt-3 flex items-center gap-1.5 text-xs">
          <div className="flex items-center gap-0.5 text-amber">
            {"★★★★★".split("").map((s, i) => (
              <span
                key={i}
                className={
                  i < Math.round(tire.rating) ? "text-amber" : "text-coal-300"
                }
              >
                {s}
              </span>
            ))}
          </div>
          <span className="text-coal-600 font-medium">
            {tire.rating.toFixed(1)} · {tire.reviews.toLocaleString()} reviews
          </span>
        </div>

        <div className="mt-4 divider-dashed" />

        <div className="mt-4 flex items-end justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-coal-500 font-bold">
              Per tire
            </div>
            <div className="h-display text-2xl text-coal-950">
              {formatUSD(tire.price)}
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-barn group-hover:text-coal-950 transition-colors">
            View
            <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </Link>
  );
}
