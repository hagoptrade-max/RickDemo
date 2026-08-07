"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { PageHero } from "@/components/page-hero";

const groups = [
  {
    heading: "Ordering",
    items: [
      {
        q: "How do I know the wheels will fit my car?",
        a: "Every fitment is verified against factory offset, bolt pattern, hub bore, load rating, and clearance data. If in doubt, our specialists confirm your order before it ships.",
      },
      {
        q: "Can I mix wheel finishes or sizes front to rear?",
        a: "Yes — many customers run staggered setups. Our vehicle finder will show you approved staggered combinations for your model.",
      },
      {
        q: "Do you match competitor pricing?",
        a: "Yes. Send us the ad, and we'll match or beat it on eligible products.",
      },
    ],
  },
  {
    heading: "Shipping & Installation",
    items: [
      {
        q: "How fast do orders ship?",
        a: "In-stock orders ship within 24 hours from our Los Angeles warehouse. Kits typically arrive in 3-5 business days.",
      },
      {
        q: "Is mounting included?",
        a: "Complimentary mounting, balancing, and TPMS transfer is included on all wheel-and-tire packages.",
      },
      {
        q: "Do you offer local installation?",
        a: "Our Van Nuys location handles installations Monday-Saturday. Otherwise, we ship to any certified installer nationwide.",
      },
    ],
  },
  {
    heading: "Warranty & Returns",
    items: [
      {
        q: "What's your return policy?",
        a: "30 days, full refund, no restocking fees on unmounted product. Mounted-and-returned product is subject to a 15% restock fee.",
      },
      {
        q: "What warranties apply?",
        a: "All wheels carry the manufacturer structural warranty. APEX layers a lifetime fitment guarantee on top of the manufacturer coverage.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <PageHero
        kicker="Answers"
        title={
          <>
            Frequently{" "}
            <span className="italic font-light text-white/60">asked.</span>
          </>
        }
        description="Everything you need to know before, during, and after your build."
        image="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="pb-24">
        <div className="container-x max-w-4xl">
          {groups.map((g) => (
            <div key={g.heading} className="mb-16">
              <h2 className="font-display text-3xl mb-6">{g.heading}</h2>
              <div className="space-y-3">
                {g.items.map((it, i) => (
                  <Item key={i} q={it.q} a={it.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left"
      >
        <span className="font-medium pr-4">{q}</span>
        <span
          className={`h-9 w-9 rounded-full flex items-center justify-center border border-white/10 transition-transform duration-500 ${
            open ? "rotate-45 bg-white text-black border-white" : ""
          }`}
        >
          <Plus size={15} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-white/70 text-sm max-w-2xl">{a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
