"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { WheelCard } from "./wheel-card";
import { wheels } from "@/lib/data";

export function FeaturedWheels() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          kicker="Featured collections"
          title={
            <>
              Wheels engineered
              <br />
              for <span className="text-white/50">the way you drive</span>
            </>
          }
          description="From street-tuned monoblocks to forged 3-piece show pieces."
          cta={{ href: "/wheels", label: "Shop all wheels" }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wheels.slice(0, 6).map((w, i) => (
            <motion.div
              key={w.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.9,
                delay: (i % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <WheelCard wheel={w} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
