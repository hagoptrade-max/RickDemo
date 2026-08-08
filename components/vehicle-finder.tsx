"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Wrench } from "lucide-react";
import { vehicleMakes, vehicleModels, vehicleYears } from "@/lib/data";

const trims = ["Base", "SLT", "Lariat", "King Ranch", "Platinum", "Limited"];

export function VehicleFinder({ onDark = false }: { onDark?: boolean }) {
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [trim, setTrim] = useState("");

  const models = make ? vehicleModels[make] ?? ["1500", "2500", "3500"] : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-md border-2 shadow-card p-5 md:p-7 ${
        onDark
          ? "bg-coal-900 border-coal-950 text-bone-100"
          : "bg-bone-50 border-coal-900"
      }`}
    >
      <div className="flex items-center gap-3 mb-5">
        <span className={`h-11 w-11 flex items-center justify-center rounded-sm ${
          onDark ? "bg-barn text-bone-50" : "bg-coal-950 text-bone-50"
        }`}>
          <Wrench size={18} />
        </span>
        <div>
          <div className={`text-[10px] uppercase tracking-widest font-bold ${
            onDark ? "text-amber-light" : "text-barn"
          }`}>
            Guaranteed Fitment · Free Returns
          </div>
          <div className={`text-lg font-bold ${onDark ? "text-bone-50" : "text-coal-950"}`}>
            Find parts that fit your truck
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
        <Select
          label="Year"
          value={year}
          onChange={setYear}
          options={vehicleYears}
          onDark={onDark}
        />
        <Select
          label="Make"
          value={make}
          onChange={(v) => {
            setMake(v);
            setModel("");
          }}
          options={vehicleMakes}
          onDark={onDark}
        />
        <Select
          label="Model"
          value={model}
          onChange={setModel}
          options={models}
          disabled={!make}
          onDark={onDark}
        />
        <Select
          label="Trim"
          value={trim}
          onChange={setTrim}
          options={trims}
          disabled={!model}
          onDark={onDark}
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
        Show Me What Fits
        <ArrowRight
          size={16}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </Link>

      <div className={`mt-4 text-center text-[10px] uppercase tracking-widest font-bold ${
        onDark ? "text-bone-300" : "text-coal-500"
      }`}>
        Free Mounting · Free Shipping · 5-Year Warranty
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
  onDark,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  disabled?: boolean;
  onDark?: boolean;
}) {
  const base = onDark
    ? "border-bone-100/20 bg-coal-800 text-bone-50"
    : "border-coal-900 bg-bone-50 text-coal-950";
  const labelColor = onDark ? "text-amber-light" : "text-barn";
  return (
    <label
      className={`relative flex flex-col rounded-md px-4 py-2.5 border-2 transition-colors ${base} ${
        disabled ? "opacity-50" : "hover:border-barn"
      }`}
    >
      <span className={`text-[10px] uppercase tracking-widest font-bold ${labelColor}`}>
        {label}
      </span>
      <select
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-transparent outline-none pt-0.5 text-sm font-bold cursor-pointer disabled:cursor-not-allowed"
      >
        <option value="" className={onDark ? "bg-coal-900" : "bg-bone-50"}>
          Select {label}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className={onDark ? "bg-coal-900" : "bg-bone-50"}>
            {o}
          </option>
        ))}
      </select>
      <span className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs ${
        onDark ? "text-bone-300" : "text-coal-500"
      }`}>
        ▾
      </span>
    </label>
  );
}
