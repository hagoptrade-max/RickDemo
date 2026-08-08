"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatUSD } from "@/lib/utils";
import type { Accessory } from "@/lib/data";

export function AccessoryCard({ item }: { item: Accessory }) {
  return (
    <Link
      href={`/product/${item.id}`}
      className="group card-rugged card-rugged-hover block"
    >
      <div className="relative aspect-square overflow-hidden bg-bone-100 border-b-2 border-coal-900">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width:768px) 100vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
        {item.tag && (
          <div className="absolute top-3 left-3 badge bg-barn text-bone-50">
            {item.tag}
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="text-[10px] uppercase tracking-widest text-barn font-bold">
          {item.brand}
        </div>
        <h3 className="mt-1 h-display text-xl leading-tight text-coal-950">
          {item.name}
        </h3>

        <div className="mt-3 flex items-center gap-1.5 text-xs">
          <div className="flex items-center gap-0.5">
            {"★★★★★".split("").map((s, i) => (
              <span
                key={i}
                className={
                  i < Math.round(item.rating) ? "text-amber" : "text-coal-300"
                }
              >
                {s}
              </span>
            ))}
          </div>
          <span className="text-coal-600 font-medium">
            {item.rating.toFixed(1)} · {item.reviews.toLocaleString()}
          </span>
        </div>

        <div className="mt-4 divider-dashed" />

        <div className="mt-4 flex items-end justify-between">
          <div className="h-display text-2xl text-coal-950">
            {formatUSD(item.price)}
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-barn group-hover:text-coal-950 transition-colors">
            Details
            <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </Link>
  );
}
