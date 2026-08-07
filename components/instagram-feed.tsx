"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";
import { galleryImages } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function InstagramFeed() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          kicker="@apex_wheels"
          title={
            <>
              Follow the
              <br />
              <span className="italic font-light text-white/60">
                movement
              </span>
            </>
          }
          description="Editorial shoots, factory tours, and the wildest customer builds — dropped daily."
          cta={{ href: "#", label: "Follow on Instagram" }}
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {galleryImages.slice(0, 6).map((img, i) => (
            <motion.a
              key={img}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-white/10"
            >
              <Image
                src={img}
                alt=""
                fill
                sizes="(max-width:768px) 50vw, 17vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="h-10 w-10 rounded-full glass-strong flex items-center justify-center">
                  <Instagram size={16} />
                </span>
              </div>
              <div className="absolute top-3 right-3 h-7 w-7 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight size={12} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
