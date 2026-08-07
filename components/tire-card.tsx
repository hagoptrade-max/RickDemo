"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { formatUSD } from "@/lib/utils";
import type { Tire } from "@/lib/data";

export function TireCard({ tire }: { tire: Tire }) {
  return (
    <Link href={`/product/${tire.id}`} className="group card card-hover block">
      <div className="relative aspect-[5/4] overflow-hidden bg-ink-800">
        <Image
          src={tire.image}
          alt={`${tire.brand} ${tire.model}`}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-black/50 backdrop-blur border border-white/15">
          {tire.type.replace("-", " ")}
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">
              {tire.brand}
            </div>
            <div className="text-lg font-medium tracking-tight">
              {tire.model}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-[0.18em] text-white/50">
              Per tire
            </div>
            <div className="font-display text-lg font-semibold">
              {formatUSD(tire.price)}
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between px-5 py-4">
        <div className="text-sm text-white/70">{tire.size}</div>
        <div className="inline-flex items-center gap-1 text-xs text-white/60">
          <Star size={11} className="fill-white/80 stroke-none" />
          {tire.rating.toFixed(1)}
          <span className="text-white/30 mx-1">·</span>
          <span>{tire.reviews}</span>
          <ArrowRight
            size={13}
            className="ml-3 transition-transform group-hover:translate-x-0.5"
          />
        </div>
      </div>
    </Link>
  );
}
