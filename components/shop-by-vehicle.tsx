"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { VehicleFinder } from "./vehicle-finder";

export function ShopByVehicleSection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-coal-950 text-bone-100 noise-warm">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-coal-950 via-coal-950/70 to-coal-950" />
      </div>

      <div className="relative container-x grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6"
        >
          <p className="kicker text-amber-light">
            <span className="text-base leading-none">★</span>
            Shop By Your Truck
          </p>
          <h2 className="mt-4 h-display text-section text-bone-50">
            Tell us what you drive.<br />
            <span className="text-amber-light italic font-normal font-serif normal-case tracking-tight">
              We'll tell you what fits.
            </span>
          </h2>
          <p className="mt-5 text-bone-200 text-lg max-w-md">
            Every wheel, tire, and lift kit is verified against your truck's
            factory specs — offset, bolt pattern, clearance, load rating. No
            guesswork. No wrong parts on the porch.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {["F-350 Dually", "RAM 3500", "Silverado HD", "Sierra Denali", "Super Duty"].map((c) => (
              <span
                key={c}
                className="px-4 py-2 rounded-md border border-bone-100/20 text-xs font-bold uppercase tracking-widest text-bone-200 bg-coal-900/60"
              >
                {c}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="lg:col-span-6">
          <VehicleFinder onDark />
        </div>
      </div>
    </section>
  );
}
