"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { PageHero } from "@/components/page-hero";

const groups = [
  {
    heading: "Ordering & Fitment",
    items: [
      {
        q: "How do I know the wheels will fit my truck?",
        a: "Every fitment is verified against factory offset, bolt pattern, hub bore, load rating, and clearance. If it doesn't fit, we cover the return shipping — no questions asked.",
      },
      {
        q: "Do you sell dually wheels?",
        a: "We stock dually setups from American Force, Alcoa, and Fuel — front and rear, polished, forged, and cast. 22.5\" and 24.5\" also available.",
      },
      {
        q: "Can I mix wheel finishes or sizes?",
        a: "Absolutely. Many customers run staggered setups. Give us a call and we'll spec it right the first time.",
      },
    ],
  },
  {
    heading: "Shipping & Installation",
    items: [
      {
        q: "How fast do orders ship?",
        a: "In-stock orders leave the yard the same day if placed before 3pm CT. Most Texas orders arrive next-day, everywhere else in 2–3 business days.",
      },
      {
        q: "Is mounting included?",
        a: "Complimentary mounting, balancing, and TPMS transfer on all wheel-and-tire packages. If you're local to Fort Worth, we'll mount them in-shop for free.",
      },
      {
        q: "Do you install lift kits locally?",
        a: "Yes — our Fort Worth shop installs suspension, lift kits, and full builds Monday through Saturday. Call to schedule.",
      },
    ],
  },
  {
    heading: "Warranty & Returns",
    items: [
      {
        q: "What's your return policy?",
        a: "30 days, full refund, no restocking fees on unmounted product. Mounted-and-returned wheels are subject to a 15% restock fee.",
      },
      {
        q: "What warranties come with wheels?",
        a: "Every wheel carries the manufacturer's structural warranty. On top of that, Lone Star adds a 5-year fitment guarantee. No fine print.",
      },
      {
        q: "Do accessories carry warranties?",
        a: "Hi-Lift jacks: lifetime. Warn winches: 7-year mechanical, lifetime finish. Rough Country lift kits: lifetime. Everything's covered.",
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
            Frequently<br />
            <span className="text-amber-light">asked.</span>
          </>
        }
        description="Everything you need to know before, during, and after your build."
        image="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "FAQ" }]}
      />

      <section className="py-16 md:py-20 paper-texture">
        <div className="container-x max-w-4xl">
          {groups.map((g) => (
            <div key={g.heading} className="mb-16">
              <h2 className="h-display text-3xl mb-6 text-coal-950">{g.heading}</h2>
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
    <div className="card-rugged overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left"
      >
        <span className="font-bold pr-4 text-coal-950">{q}</span>
        <span
          className={`h-10 w-10 rounded-sm flex items-center justify-center border-2 border-coal-900 transition-transform duration-300 shrink-0 ${
            open ? "rotate-45 bg-coal-950 text-bone-50" : "bg-bone-50 text-coal-900"
          }`}
        >
          <Plus size={16} className="stroke-[2.5]" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-coal-700 max-w-2xl">{a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
