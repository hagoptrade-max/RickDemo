"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export function PageHero({
  kicker,
  title,
  description,
  image,
  breadcrumb,
}: {
  kicker: string;
  title: React.ReactNode;
  description?: string;
  image: string;
  breadcrumb?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative bg-coal-950 text-bone-100 noise-warm overflow-hidden">
      <div className="absolute inset-0 -z-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-coal-950/50 via-coal-950/70 to-coal-950" />
      </div>

      <div className="relative container-x py-16 md:py-24">
        {breadcrumb && (
          <nav className="mb-6 text-[11px] uppercase tracking-widest font-bold text-bone-300 flex items-center gap-2">
            <Link href="/" className="hover:text-bone-50">
              Home
            </Link>
            {breadcrumb.map((c, i) => (
              <span key={i} className="flex items-center gap-2">
                <ChevronRight size={12} className="text-bone-400" />
                {c.href ? (
                  <Link href={c.href} className="hover:text-bone-50">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-bone-50">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="kicker text-amber-light"
        >
          <span>★</span>
          {kicker}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="h-display text-display font-normal mt-4 max-w-4xl text-bone-50 text-balance"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-6 max-w-2xl text-bone-200 text-lg"
          >
            {description}
          </motion.p>
        )}
      </div>

      <div className="relative h-1 bg-flag-red" />
      <div className="relative h-1 bg-bone-50" />
      <div className="relative h-1 bg-flag-blue" />
    </section>
  );
}
