"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { VehicleFinder } from "./vehicle-finder";

export function ShopByVehicleSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          className="object-cover object-center opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/70 to-ink-950" />
      </div>

      <div className="container-x">
        <SectionHeading
          kicker="Precision Fitment"
          title={
            <>
              Shop by <span className="italic font-light text-white/60">vehicle</span>
            </>
          }
          description="Every wheel is verified for offset, bolt pattern, and clearance so you order with total confidence."
          align="center"
        />

        <div className="mx-auto max-w-3xl">
          <VehicleFinder />
        </div>

        {/* Category chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-14 flex flex-wrap justify-center gap-2"
        >
          {[
            "Truck & SUV",
            "Sports",
            "Luxury",
            "EV",
            "Off-Road",
            "Show Cars",
          ].map((c) => (
            <button
              key={c}
              className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.02] text-sm text-white/80 hover:text-white hover:bg-white/[0.06] hover:border-white/20 transition-colors"
            >
              {c}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
