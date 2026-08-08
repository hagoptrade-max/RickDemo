"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { buildShowcase } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function CustomerRigs() {
  return (
    <section className="py-20 md:py-28 bg-coal-950 text-bone-100 noise-warm">
      <div className="container-x">
        <SectionHeading
          onDark
          kicker="Customer Rigs"
          title={
            <>
              Trucks that <span className="text-amber-light">work.</span>
            </>
          }
          description="Real customers. Real builds. Tag @lonestarwheel for a chance to be featured — we print a t-shirt for every truck we ship."
          cta={{ href: "/gallery", label: "See The Whole Yard" }}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {buildShowcase.map((b, i) => (
            <motion.a
              key={b.id}
              href="/gallery"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group relative card-rugged aspect-[4/5] block overflow-hidden bg-coal-900"
            >
              <Image
                src={b.image}
                alt={b.title}
                fill
                sizes="(max-width:768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coal-950 via-coal-950/30 to-transparent" />
              <div className="absolute top-4 left-4 badge bg-amber-light text-coal-950">
                Featured Build
              </div>
              <div className="absolute inset-x-5 bottom-5">
                <div className="text-[10px] uppercase tracking-widest text-amber-light font-bold">
                  Owner Build
                </div>
                <div className="mt-1 h-display text-2xl md:text-3xl text-bone-50">
                  {b.title}
                </div>
                <div className="mt-1 text-sm text-bone-200">{b.subtitle}</div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
