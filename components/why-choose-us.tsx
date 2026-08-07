"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Wrench,
  Award,
  RotateCcw,
} from "lucide-react";
import { SectionHeading } from "./section-heading";

const features = [
  {
    icon: ShieldCheck,
    title: "Fitment Guarantee",
    body: "Verified by real technicians against factory specs — every order.",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    body: "Complimentary nationwide shipping on all wheel + tire kits.",
  },
  {
    icon: CreditCard,
    title: "0% Financing",
    body: "Split payments over 6, 12, or 24 months with instant approval.",
  },
  {
    icon: Wrench,
    title: "Free Mounting",
    body: "Complimentary mounting, balancing, and TPMS on all kits.",
  },
  {
    icon: Award,
    title: "Lifetime Support",
    body: "White-glove specialists on-call for the life of your build.",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    body: "Change your mind? Full refund, no restocking fees.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          kicker="Why APEX"
          title={
            <>
              A better way
              <br />
              <span className="italic font-light text-white/60">
                to build your car
              </span>
            </>
          }
          description="Every touchpoint is engineered like the products we sell — considered, refined, and made to last."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.8,
                delay: (i % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group card p-8 hover:border-white/20 hover:-translate-y-1 transition-all duration-500"
            >
              <div className="relative h-12 w-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-6 group-hover:bg-white/[0.08] transition-colors">
                <f.icon size={18} className="text-white/90" />
              </div>
              <h3 className="font-display text-xl font-medium">{f.title}</h3>
              <p className="mt-2 text-sm text-white/60 max-w-xs">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
