"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Phone, ShieldCheck, Wrench } from "lucide-react";
import { heroImage } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-coal-950 text-bone-100 noise-warm">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-coal-950 via-coal-950/85 to-coal-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-coal-950 via-transparent to-coal-950/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-x pt-16 md:pt-24 pb-20 md:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        <div className="lg:col-span-8 max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest font-bold text-amber-light"
          >
            <span className="inline-flex items-center gap-1">
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </span>
            Family Owned · Est. 1987 · Fort Worth, Texas
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="h-hero text-hero mt-6 text-bone-50"
          >
            <span className="block">Built to</span>
            <span className="block">
              <span className="text-amber-light">Haul.</span>{" "}
              Made to
            </span>
            <span className="block">
              <span className="italic font-normal text-bone-200 font-serif normal-case tracking-tight">
                last a lifetime.
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-8 max-w-xl text-lg md:text-xl text-bone-200"
          >
            Heavy-duty wheels, tires, and accessories for the men and women who
            get it done. American-made. Fleet-tested. Shipped free across the
            United States.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="mt-10 flex flex-col sm:flex-row gap-3"
          >
            <Link href="/vehicle-finder" className="btn-primary group">
              Shop By Truck
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <a
              href="tel:9725550187"
              className="btn-cream group"
            >
              <Phone size={15} className="stroke-[2.5]" />
              (972) 555-0187
            </a>
          </motion.div>

          {/* Feature badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl"
          >
            {[
              { icon: "★", label: "Made in USA", sub: "Wherever possible" },
              { icon: <ShieldCheck size={16} />, label: "5-Year Warranty", sub: "On all wheels" },
              { icon: <Wrench size={16} />, label: "Free Mounting", sub: "On packages" },
            ].map((f, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-coal-900/80 border border-bone-200/10 rounded-md px-4 py-3 backdrop-blur-sm"
              >
                <span className="h-8 w-8 shrink-0 flex items-center justify-center bg-barn text-bone-50 text-sm font-bold rounded-sm">
                  {f.icon}
                </span>
                <div className="leading-tight">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-bone-50">
                    {f.label}
                  </div>
                  <div className="text-[10px] text-bone-300 uppercase tracking-wider">
                    {f.sub}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column: reviews stamp */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="lg:col-span-4 flex lg:justify-end"
        >
          <div className="bg-bone-50 text-coal-950 border-2 border-coal-900 rounded-md p-6 max-w-xs shadow-stamp">
            <div className="flex items-center gap-1 text-amber text-lg">
              {"★★★★★".split("").map((s, i) => (
                <span key={i}>{s}</span>
              ))}
            </div>
            <div className="mt-3 h-display text-3xl">4.9 / 5 · 12,400+ Reviews</div>
            <div className="mt-3 text-sm text-coal-600 leading-relaxed">
              "Fastest shipping in the business and the crew actually picks up
              the phone. Don't make trucks like they used to — but these folks
              still make service like they used to."
            </div>
            <div className="mt-3 text-[11px] uppercase tracking-widest text-barn font-bold">
              — Verified Google Review
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom flag strip */}
      <div className="relative z-10 border-t border-bone-100/10">
        <div className="h-1 bg-flag-red" />
        <div className="h-1 bg-bone-50" />
        <div className="h-1 bg-flag-blue" />
      </div>
    </section>
  );
}
