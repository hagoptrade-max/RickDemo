"use client";

import { motion } from "framer-motion";
import { Wrench, Truck, ShieldCheck, HeartHandshake } from "lucide-react";
import { SectionHeading } from "./section-heading";

const pillars = [
  {
    icon: HeartHandshake,
    title: "Family Owned Since 1987",
    body: "Started by a Marine, still run by his kids. Three generations of the same family answering the phone.",
  },
  {
    icon: Truck,
    title: "Ships From Fort Worth",
    body: "In-stock orders leave the yard the same day. Most Texas orders arrive next-day, everywhere else in 2-3.",
  },
  {
    icon: Wrench,
    title: "Real Techs on the Phone",
    body: "Call us. A real person picks up. Every tech has 15+ years turning wrenches — no scripts, no runaround.",
  },
  {
    icon: ShieldCheck,
    title: "5-Year Wheel Warranty",
    body: "Every wheel we sell carries a 5-year structural warranty backed by us — not just the manufacturer.",
  },
];

export function WhyTexas() {
  return (
    <section className="py-20 md:py-28 paper-texture">
      <div className="container-x">
        <SectionHeading
          kicker="Why Texas Trusts Us"
          title={
            <>
              A handshake still means <br className="hidden md:block" />
              <span className="text-barn">something here.</span>
            </>
          }
          description="We do it the old way — because the old way still works. Real service. Real people. Real warranties."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.06 }}
              className="card-rugged p-8 group hover:-translate-y-1 transition-transform"
            >
              <div className="h-14 w-14 rounded-sm bg-coal-950 text-amber-light border-2 border-coal-950 flex items-center justify-center mb-6 group-hover:bg-barn group-hover:text-bone-50 transition-colors">
                <p.icon size={22} className="stroke-[2]" />
              </div>
              <h3 className="h-display text-2xl text-coal-950">{p.title}</h3>
              <p className="mt-3 text-coal-600 text-sm leading-relaxed">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
