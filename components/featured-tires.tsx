"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { TireCard } from "./tire-card";
import { tires } from "@/lib/data";

export function FeaturedTires() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          kicker="Rubber that performs"
          title={
            <>
              Tires built for
              <br />
              <span className="italic font-light text-white/60">
                every terrain
              </span>
            </>
          }
          description="Ultra-high-performance summer compounds, aggressive all-terrains, and everything in between."
          cta={{ href: "/tires", label: "Shop all tires" }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tires.slice(0, 6).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.9,
                delay: (i % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <TireCard tire={t} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
