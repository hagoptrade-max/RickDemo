"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { WheelCard } from "./wheel-card";
import { TireCard } from "./tire-card";
import { wheels, tires } from "@/lib/data";
import { cn } from "@/lib/utils";

const tabs = ["All", "Wheels", "Tires", "Off-Road", "Luxury"] as const;
type Tab = (typeof tabs)[number];

export function LatestProducts() {
  const [tab, setTab] = useState<Tab>("All");

  const filteredWheels = wheels.filter((w) => {
    if (tab === "Off-Road") return w.category === "off-road";
    if (tab === "Luxury") return w.category === "luxury";
    return true;
  });

  const showWheels = tab === "All" || tab === "Wheels" || tab === "Off-Road" || tab === "Luxury";
  const showTires = tab === "All" || tab === "Tires";

  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          kicker="Fresh drops"
          title="Latest arrivals"
          description="New finishes, new sizes, new fitments — updated weekly."
          cta={{ href: "/wheels", label: "Shop new" }}
        />

        <div className="flex flex-wrap items-center gap-2 mb-10">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm border transition-colors",
                tab === t
                  ? "bg-white text-black border-white"
                  : "text-white/70 hover:text-white bg-white/[0.02] border-white/10 hover:border-white/20"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {showWheels &&
            filteredWheels.slice(0, showTires ? 4 : 8).map((w, i) => (
              <motion.div
                key={w.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: (i % 4) * 0.05 }}
              >
                <WheelCard wheel={w} />
              </motion.div>
            ))}
          {showTires &&
            tires.slice(0, showWheels ? 4 : 8).map((t, i) => (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: (i % 4) * 0.05 }}
              >
                <TireCard tire={t} />
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
