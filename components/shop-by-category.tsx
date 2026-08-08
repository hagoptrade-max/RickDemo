"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./section-heading";

const categories = [
  {
    href: "/wheels",
    title: "Commercial Wheels",
    tag: "8 & 10 Lug · Dually · HD",
    image:
      "https://images.unsplash.com/photo-1626668893632-6f3a4466d109?auto=format&fit=crop&w=1600&q=80",
  },
  {
    href: "/tires",
    title: "Heavy-Duty Tires",
    tag: "All-Terrain · Mud · Commercial",
    image:
      "https://images.unsplash.com/photo-1600661653561-629509216d81?auto=format&fit=crop&w=1600&q=80",
  },
  {
    href: "/jacks",
    title: "Jacks & Lifts",
    tag: "Hi-Lift · Hydraulic · 3-Ton+",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1600&q=80",
  },
  {
    href: "/accessories",
    title: "Truck Accessories",
    tag: "Winches · Toolboxes · Lights",
    image:
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1600&q=80",
  },
  {
    href: "/accessories?cat=lift-kits",
    title: "Suspension & Lift Kits",
    tag: "2\" – 8\" · All Makes",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80",
  },
  {
    href: "/accessories?cat=lighting",
    title: "Lighting & LED",
    tag: "Bars · Pods · Auxiliary",
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1600&q=80",
  },
];

export function ShopByCategory() {
  return (
    <section className="py-20 md:py-28 paper-texture">
      <div className="container-x">
        <SectionHeading
          kicker="Shop the Yard"
          title={
            <>
              Everything your <br className="hidden md:block" />
              rig needs to <span className="underline-flourish text-barn">work harder</span>.
            </>
          }
          description="From polished 22.5s to a Hi-Lift jack that'll outlive your truck — six departments, all built for the job."
          cta={{ href: "/wheels", label: "Browse Everything" }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((c, i) => (
            <motion.div
              key={c.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: (i % 3) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                href={c.href}
                className="card-rugged card-rugged-hover block aspect-[5/6] group"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coal-950 via-coal-950/30 to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-4 left-4 badge bg-bone-50 text-coal-950 border-2 border-coal-950">
                    ★ Shop {c.title.split(" ")[0]}
                  </div>

                  {/* Bottom label */}
                  <div className="absolute inset-x-5 bottom-5">
                    <div className="text-[11px] font-bold uppercase tracking-widest text-amber-light">
                      {c.tag}
                    </div>
                    <div className="mt-1 h-display text-3xl md:text-4xl text-bone-50">
                      {c.title}
                    </div>
                    <div className="mt-3 inline-flex items-center gap-2 text-bone-100 font-bold text-sm uppercase tracking-widest">
                      Shop Now
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </div>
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
