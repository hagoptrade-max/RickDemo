"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { WheelCard } from "./wheel-card";
import { wheels } from "@/lib/data";

export function Bestsellers() {
  const featured = wheels.slice(0, 4);
  return (
    <section className="py-20 md:py-28 paper-texture">
      <div className="container-x">
        <SectionHeading
          kicker="Working Men's Favorites"
          title={
            <>
              This month's <span className="text-barn">bestsellers</span>.
            </>
          }
          description="These are the wheels our customers keep coming back for — the ones that show up on job sites, ranches, and race trailers across the country."
          cta={{ href: "/wheels", label: "Shop All Wheels" }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((w, i) => (
            <motion.div
              key={w.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.06 }}
            >
              <WheelCard wheel={w} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
