"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { AccessoryCard } from "./accessory-card";
import { accessories } from "@/lib/data";

export function AccessoriesShowcase() {
  return (
    <section className="py-20 md:py-28 paper-texture">
      <div className="container-x">
        <SectionHeading
          kicker="Jacks · Winches · Lifts · Lights"
          title={
            <>
              The gear that <br className="hidden md:block" />
              <span className="underline-flourish text-barn">gets you home</span>.
            </>
          }
          description="Hi-Lift jacks that outlive trucks. Warn winches you can pull a stump with. Rigid light bars bright enough to read a map by."
          cta={{ href: "/accessories", label: "All Accessories" }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Big feature tile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 card-rugged relative overflow-hidden aspect-[6/7] lg:aspect-auto"
          >
            <Image
              src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1800&q=80"
              alt="Hi-Lift Jacks"
              fill
              sizes="(max-width:1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-coal-950 via-coal-950/30 to-transparent" />
            <div className="absolute top-6 left-6 flex flex-col gap-2 items-start">
              <span className="badge bg-flag-red text-bone-50 border-2 border-bone-50/20">
                ★ USA Made
              </span>
              <span className="badge bg-bone-50 text-coal-950">
                Editors' Pick
              </span>
            </div>
            <div className="absolute inset-x-6 bottom-6">
              <div className="text-[11px] uppercase tracking-widest text-amber-light font-bold">
                Featured · Recovery
              </div>
              <div className="mt-2 h-display text-4xl md:text-5xl text-bone-50">
                Hi-Lift 48" Cast/Steel Jack
              </div>
              <p className="mt-3 text-bone-200 max-w-md">
                7,000 lb rated. Made in Bloomfield, Indiana since 1905. There's
                a reason every pickup you see on the highway has one strapped to
                the roll bar.
              </p>
              <Link
                href="/product/hi-lift-jack"
                className="btn-primary mt-6 group"
              >
                Shop the Jack
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </motion.div>

          {/* Product grid 2x2 */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {accessories.slice(0, 4).map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.05 }}
              >
                <AccessoryCard item={a} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
