"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { lifestyleImage } from "@/lib/data";

export function LifestyleBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.0]);

  return (
    <section ref={ref} className="relative py-16 md:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] aspect-[16/10] md:aspect-[21/9]">
          <motion.div style={{ y, scale }} className="absolute inset-0">
            <Image
              src={lifestyleImage}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />

          <div className="relative z-10 h-full flex items-end p-8 md:p-16">
            <div className="max-w-2xl">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="kicker mb-5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent-electric" />
                Editorial · Series 26
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.05 }}
                className="font-display text-display font-semibold text-balance"
              >
                Where the pavement
                <br />
                <span className="italic font-light text-white/70">ends.</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.15 }}
                className="mt-4 text-white/70 max-w-md text-balance"
              >
                A ground-up film following four builds, four terrains, and the
                obsession behind every offset.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.25 }}
                className="mt-8 flex gap-3"
              >
                <Link href="/gallery" className="btn-primary group">
                  Watch the story
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
                <Link href="/wheels" className="btn-ghost">
                  Shop the collection
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
