"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function PageHero({
  kicker,
  title,
  description,
  image,
}: {
  kicker: string;
  title: React.ReactNode;
  description?: string;
  image: string;
}) {
  return (
    <section className="relative pt-40 pb-24 md:pt-52 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/60 to-ink-950" />
      </div>

      <div className="container-x">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="kicker mb-6"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent-electric" />
          {kicker}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-display font-semibold text-balance max-w-4xl"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mt-6 max-w-xl text-white/60 text-lg"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
