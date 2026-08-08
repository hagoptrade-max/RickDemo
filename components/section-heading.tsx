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
  onDark = false,
}: {
  kicker?: string;
  title: React.ReactNode;
  description?: string;
  cta?: { href: string; label: string };
  align?: "between" | "center";
  onDark?: boolean;
}) {
  return (
    <div
      className={
        align === "center"
          ? "flex flex-col items-center text-center gap-3 mb-12"
          : "flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
      }
    >
      <div className={align === "center" ? "max-w-3xl" : "max-w-3xl"}>
        {kicker && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className={`kicker mb-3 ${onDark ? "text-amber-light" : ""}`}
          >
            <span className="text-base leading-none">★</span>
            {kicker}
          </motion.p>
        )}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={`h-display text-section text-balance ${
            onDark ? "text-bone-50" : "text-coal-950"
          }`}
        >
          {title}
        </motion.h2>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className={`mt-4 max-w-xl text-base md:text-lg text-balance ${
              onDark ? "text-bone-300" : "text-coal-600"
            }`}
          >
            {description}
          </motion.p>
        )}
      </div>
      {cta && (
        <Link
          href={cta.href}
          className={`inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest group self-start md:self-end ${
            onDark
              ? "text-amber-light hover:text-bone-50"
              : "text-barn hover:text-coal-950"
          }`}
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
