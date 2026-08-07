"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Car } from "lucide-react";
import { vehicleMakes, vehicleModels, vehicleYears } from "@/lib/data";

const trims = ["Base", "Sport", "Premium", "Performance"];

export function VehicleFinder({ compact = false }: { compact?: boolean }) {
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [trim, setTrim] = useState("");

  const models = make ? vehicleModels[make] ?? ["Model 1", "Model 2"] : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={
        compact
          ? "glass-strong rounded-3xl p-5 md:p-6"
          : "glass-strong rounded-[2rem] p-6 md:p-10 shadow-glass"
      }
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
            <Car size={18} className="text-white/90" />
          </span>
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-white/50">
              Fitment Guaranteed
            </div>
            <div className="text-sm text-white/90">
              Find wheels & tires that fit your vehicle
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
        <Select
          label="Year"
          value={year}
          onChange={setYear}
          options={vehicleYears}
        />
        <Select
          label="Make"
          value={make}
          onChange={(v) => {
            setMake(v);
            setModel("");
          }}
          options={vehicleMakes}
        />
        <Select
          label="Model"
          value={model}
          onChange={setModel}
          options={models}
          disabled={!make}
        />
        <Select
          label="Trim"
          value={trim}
          onChange={setTrim}
          options={trims}
          disabled={!model}
        />
      </div>

      <Link
        href={
          year && make && model
            ? `/vehicle-finder?year=${year}&make=${make}&model=${model}`
            : "/vehicle-finder"
        }
        className="btn-primary w-full mt-4 group"
      >
        Find My Fitment
        <ArrowRight
          size={16}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </Link>

      <div className="mt-4 text-center text-[11px] uppercase tracking-[0.2em] text-white/40">
        No fee mounting · Ships in 24 hours · Free returns
      </div>
    </motion.div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  disabled?: boolean;
}) {
  return (
    <label
      className={`relative flex flex-col rounded-2xl px-4 py-3 border transition-colors ${
        disabled
          ? "border-white/[0.06] bg-white/[0.02] opacity-60"
          : "border-white/10 bg-white/[0.03] hover:border-white/20"
      }`}
    >
      <span className="text-[10px] uppercase tracking-[0.22em] text-white/40">
        {label}
      </span>
      <select
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-transparent text-white outline-none pt-1 text-sm cursor-pointer disabled:cursor-not-allowed"
      >
        <option value="" className="bg-ink-900">
          Select {label}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-ink-900">
            {o}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/40 text-xs">
        ▾
      </span>
    </label>
  );
}
