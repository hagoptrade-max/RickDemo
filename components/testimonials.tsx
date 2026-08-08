"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-bone-200">
      <div className="container-x">
        <div className="text-center mb-14">
          <p className="kicker mb-3">
            <span>★</span> 4.9/5 · 12,400+ Verified Reviews
          </p>
          <h2 className="h-display text-section text-coal-950 text-balance">
            What our neighbors say.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="card-rugged p-8 flex flex-col h-full"
            >
              <div className="flex items-center gap-0.5 text-amber text-xl">
                {"★★★★★"}
              </div>
              <blockquote className="mt-6 font-serif text-xl md:text-2xl leading-snug text-coal-900">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-auto pt-8">
                <div className="divider-dashed mb-4" />
                <div className="font-bold text-coal-950">{t.name}</div>
                <div className="text-sm text-coal-600">{t.role}</div>
                <div className="text-[11px] uppercase tracking-widest text-barn font-bold mt-2">
                  ★ {t.location}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
