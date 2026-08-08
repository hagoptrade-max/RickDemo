"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { brands } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function BrandMarquee() {
  return (
    <section className="py-20 md:py-24 bg-bone-100">
      <div className="container-x">
        <SectionHeading
          kicker="Brands We Bet Our Name On"
          title={
            <>
              The best names in the business,<br />
              <span className="italic font-normal font-serif normal-case tracking-tight text-barn">
                under one roof.
              </span>
            </>
          }
          description="American Force. Alcoa. Method. BFG. Warn. Hi-Lift. If it's the best-in-class, we stock it."
          cta={{ href: "/brands", label: "All Brands" }}
        />

        {/* Marquee */}
        <div className="marquee mb-14 border-y-2 border-coal-900 py-8">
          <div className="marquee-track gap-14 px-8">
            {[...brands, ...brands].map((b, i) => (
              <div
                key={`${b.id}-${i}`}
                className="flex items-center gap-4 shrink-0 whitespace-nowrap"
              >
                <span className="h-display text-4xl md:text-5xl text-coal-950 tracking-tight uppercase">
                  {b.name}
                </span>
                {b.since && (
                  <span className="text-[10px] uppercase tracking-widest text-barn font-bold border-l-2 border-coal-900 pl-4">
                    Since {b.since}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Featured brand tiles */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {brands.slice(0, 4).map((b, i) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
            >
              <Link
                href={`/brands/${b.id}`}
                className="card-rugged card-rugged-hover block aspect-[5/6] relative group bg-coal-950"
              >
                <div className="absolute inset-0 stars-band opacity-15" />
                <Image
                  src={b.image}
                  alt={b.name}
                  fill
                  sizes="(max-width:768px) 50vw, 25vw"
                  className="object-contain p-8 transition-transform duration-700 group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coal-950 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-4">
                  {b.since && (
                    <div className="text-[10px] uppercase tracking-widest text-amber-light font-bold">
                      Est. {b.since}
                    </div>
                  )}
                  <div className="mt-1 h-display text-2xl text-bone-50">
                    {b.name}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
