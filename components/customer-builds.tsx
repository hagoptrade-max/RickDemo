"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { customerBuilds } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function CustomerBuildsSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          kicker="Owner spotlight"
          title="Customer builds"
          description="Real vehicles, real owners. Tag @apex_wheels for a chance to be featured."
          cta={{ href: "/gallery", label: "See gallery" }}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {customerBuilds.map((b, i) => (
            <motion.a
              key={b.id}
              href="/gallery"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.9,
                delay: (i % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group card card-hover block aspect-[4/3] relative"
            >
              <Image
                src={b.image}
                alt={b.title}
                fill
                sizes="(max-width:768px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-[900ms] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-white/60">
                    Featured Build
                  </div>
                  <div className="font-display text-2xl font-medium mt-1">
                    {b.title}
                  </div>
                  <div className="text-sm text-white/70 mt-1">{b.subtitle}</div>
                </div>
                <span className="h-10 w-10 rounded-full glass flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
