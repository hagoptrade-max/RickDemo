"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Play, Search } from "lucide-react";
import { heroPoster } from "@/lib/data";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const wheelRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[720px] w-full overflow-hidden bg-ink-950 noise"
    >
      {/* Background layer */}
      <motion.div style={{ y: yImg }} className="absolute inset-0">
        <Image
          src={heroPoster}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-ink-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(59,130,246,0.14),transparent_55%)]" />
      </motion.div>

      {/* Big rotating wheel silhouette (right side) */}
      <motion.div
        style={{ rotate: wheelRotate }}
        className="absolute -right-[20vw] top-1/2 -translate-y-1/2 h-[110vh] w-[110vh] pointer-events-none opacity-70 hidden md:block"
      >
        <div className="absolute inset-0 rounded-full border border-white/10" />
        <div className="absolute inset-[4%] rounded-full border border-white/[0.08]" />
        <div className="absolute inset-[12%] rounded-full border border-white/[0.06]" />
        {/* spokes */}
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-white/20 via-white/[0.04] to-transparent origin-bottom"
            style={{ transform: `translateX(-50%) rotate(${i * 36}deg)` }}
          />
        ))}
        <div className="absolute inset-[38%] rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/10" />
        <div className="absolute inset-[46%] rounded-full bg-ink-900 border border-white/10" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 container-x h-full flex flex-col justify-end pb-24 pt-40"
      >
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="kicker mb-6"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-electric animate-pulse" />
            APEX · Season 26 Collection
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-hero font-semibold text-balance"
          >
            Performance
            <br />
            starts from the
            <br />
            <span className="italic font-light text-white/70">ground up.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-xl text-white/60 text-lg text-balance"
          >
            Forged wheels, high-performance tires, and precision fitment for
            enthusiasts who refuse to compromise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col sm:flex-row gap-3"
          >
            <Link href="/vehicle-finder" className="btn-primary group">
              <Search size={16} />
              Search Vehicle
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <Link href="/wheels" className="btn-ghost">
              Browse Wheels
            </Link>
          </motion.div>
        </div>

        {/* Bottom row: play reel + metrics */}
        <div className="mt-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <button className="group inline-flex items-center gap-4 self-start">
            <span className="relative h-12 w-12 rounded-full glass-strong flex items-center justify-center group-hover:scale-105 transition-transform">
              <Play size={14} className="ml-0.5 fill-white" />
            </span>
            <span className="text-left">
              <span className="block text-[11px] uppercase tracking-[0.22em] text-white/50">
                Watch the film
              </span>
              <span className="block text-sm text-white/90">
                Behind the season
              </span>
            </span>
          </button>

          <div className="grid grid-cols-3 gap-8 md:gap-16">
            <Stat number="2,400+" label="Wheel styles" />
            <Stat number="35" label="Elite brands" />
            <Stat number="24hr" label="Ships nationwide" />
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl md:text-4xl font-semibold">
        {number}
      </div>
      <div className="text-[11px] uppercase tracking-[0.22em] text-white/50 mt-1">
        {label}
      </div>
    </div>
  );
}
