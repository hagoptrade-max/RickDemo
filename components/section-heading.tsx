"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function SectionHeading({
  kicker,
  title,
  description,
  cta,
  align = "between",
}: {
  kicker?: string;
  title: React.ReactNode;
  description?: string;
  cta?: { href: string; label: string };
  align?: "between" | "center";
}) {
  return (
    <div
      className={
        align === "center"
          ? "flex flex-col items-center text-center gap-4 mb-14"
          : "flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
      }
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        {kicker && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="kicker mb-4"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-electric" />
            {kicker}
          </motion.p>
        )}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-section text-balance"
        >
          {title}
        </motion.h2>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="mt-4 text-white/60 max-w-lg text-balance"
          >
            {description}
          </motion.p>
        )}
      </div>
      {cta && (
        <Link
          href={cta.href}
          className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white group self-start md:self-end"
        >
          {cta.label}
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      )}
    </div>
  );
}
