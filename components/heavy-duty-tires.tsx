"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { TireCard } from "./tire-card";
import { tires } from "@/lib/data";

export function HeavyDutyTires() {
  return (
    <section className="py-20 md:py-28 bg-bone-200">
      <div className="container-x">
        <SectionHeading
          kicker="Rubber That Works"
          title={
            <>
              Heavy-duty tires,<br />
              <span className="italic font-normal font-serif normal-case tracking-tight text-barn">
                built for every mile.
              </span>
            </>
          }
          description="All-terrains for the ranch, mud-terrains for the trail, highway rubber for the fleet — we stock every one."
          cta={{ href: "/tires", label: "Shop All Tires" }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tires.slice(0, 6).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.06 }}
            >
              <TireCard tire={t} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
