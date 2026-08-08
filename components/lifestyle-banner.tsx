"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function LifestyleBanner() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden border-2 border-coal-950 shadow-card aspect-[16/10] md:aspect-[21/9]">
          <Image
            src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2400&q=90"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-coal-950 via-coal-950/60 to-transparent" />

          <div className="relative z-10 h-full flex items-end p-8 md:p-16">
            <div className="max-w-2xl">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="kicker text-amber-light"
              >
                <span>★</span> Fleet Program · Since 1993
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.05 }}
                className="mt-4 h-display text-display text-bone-50 text-balance"
              >
                Running a fleet?<br />
                <span className="italic font-normal font-serif normal-case tracking-tight text-amber-light">
                  We've been there.
                </span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="mt-4 text-bone-200 max-w-lg text-lg"
              >
                Volume pricing, net-30 terms, dedicated account rep, and 24-hour
                nationwide fulfillment. From 5 trucks to 500.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="mt-8 flex gap-3"
              >
                <Link href="/contact" className="btn-primary group">
                  Talk to Fleet Sales
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
                <a href="tel:9725550187" className="btn-cream">
                  (972) 555-0187
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
