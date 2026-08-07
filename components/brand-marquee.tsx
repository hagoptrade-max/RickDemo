"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { brands } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function BrandMarquee() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          kicker="Trusted by the best"
          title="Popular brands"
          description="A hand-picked roster of the industry's most respected wheel and tire manufacturers."
          cta={{ href: "/brands", label: "All brands" }}
        />
      </div>

      {/* Marquee row */}
      <div className="marquee">
        <div className="marquee-track">
          {[...brands, ...brands].map((b, i) => (
            <BrandChip key={`${b.id}-${i}`} name={b.name} image={b.image} />
          ))}
        </div>
        <div className="marquee-track" aria-hidden="true">
          {[...brands, ...brands].map((b, i) => (
            <BrandChip key={`${b.id}-b-${i}`} name={b.name} image={b.image} />
          ))}
        </div>
      </div>

      {/* Featured tiles */}
      <div className="container-x mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
        {brands.slice(0, 4).map((b, i) => (
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.05 }}
          >
            <Link
              href={`/brands/${b.id}`}
              className="group card card-hover block aspect-[4/5] relative"
            >
              <Image
                src={b.image}
                alt={b.name}
                fill
                sizes="(max-width:768px) 50vw, 25vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-white/60">
                    {b.category}
                  </div>
                  <div className="font-display text-xl font-medium mt-1">
                    {b.name}
                  </div>
                </div>
                <span className="h-8 w-8 rounded-full glass flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  →
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function BrandChip({ name, image }: { name: string; image: string }) {
  return (
    <div className="flex items-center gap-4 shrink-0">
      <div className="relative h-12 w-12 rounded-full overflow-hidden border border-white/10">
        <Image
          src={image}
          alt=""
          fill
          sizes="48px"
          className="object-cover opacity-70"
        />
      </div>
      <span className="font-display text-4xl md:text-5xl font-medium text-white/25 hover:text-white transition-colors uppercase tracking-tight">
        {name}
      </span>
    </div>
  );
}
