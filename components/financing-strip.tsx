"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const plans = ["Klarna", "Affirm", "Snap Finance", "Progressive Leasing", "Katapult"];
const perks = [
  "Instant approval decisions",
  "No hard credit check",
  "0% APR options on qualifying carts",
  "Split into 4 · 6 · 12 · 24 months",
];

export function FinancingStrip() {
  return (
    <section className="py-16 md:py-24 bg-coal-950 text-bone-100 noise-warm">
      <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="kicker text-amber-light">
            <span>★</span> No Credit? No Problem.
          </p>
          <h2 className="mt-4 h-display text-section text-bone-50">
            Take it home <br />
            <span className="italic font-normal font-serif normal-case tracking-tight text-amber-light">
              today.
            </span>
          </h2>
          <p className="mt-5 text-bone-200 text-lg max-w-md">
            Five financing partners. Instant decisions. Bad credit? No credit?
            We'll get you a lease-to-own option before you finish your coffee.
          </p>

          <ul className="mt-8 space-y-2">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-bone-100">
                <span className="h-6 w-6 shrink-0 bg-barn rounded-sm flex items-center justify-center">
                  <Check size={14} className="stroke-[3]" />
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <Link href="/financing" className="btn-primary mt-8 group">
            See Financing Options
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="grid grid-cols-2 gap-3"
        >
          {plans.map((p, i) => (
            <div
              key={p}
              className={`aspect-[16/9] rounded-md border-2 flex flex-col items-center justify-center text-center p-4 ${
                i === 0
                  ? "col-span-2 bg-bone-50 text-coal-950 border-bone-50"
                  : "bg-coal-900 text-bone-50 border-bone-100/15"
              }`}
            >
              <div className="text-[10px] uppercase tracking-widest font-bold text-barn mb-1">
                Partner
              </div>
              <div className="h-display text-3xl">{p}</div>
              <div className={`text-xs mt-1 ${
                i === 0 ? "text-coal-600" : "text-bone-300"
              }`}>
                Apply in 60 seconds
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
