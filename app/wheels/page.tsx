import { PageHero } from "@/components/page-hero";
import { WheelCard } from "@/components/wheel-card";
import { wheels } from "@/lib/data";
import { SlidersHorizontal } from "lucide-react";

export const metadata = { title: "Wheels · APEX" };

const filters = [
  "All",
  "Luxury",
  "Performance",
  "Off-Road",
  "Truck",
  "Forged",
  "18\"",
  "20\"",
  "22\"",
];

export default function WheelsPage() {
  return (
    <>
      <PageHero
        kicker="Collection · Wheels"
        title={
          <>
            Wheels, chosen with{" "}
            <span className="italic font-light text-white/60">intent.</span>
          </>
        }
        description="From forged monoblocks to street-tuned cast wheels — every spec, every fitment, all in one place."
        image="https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="pb-24">
        <div className="container-x">
          <div className="glass rounded-3xl p-4 flex flex-wrap items-center gap-2 mb-10">
            <span className="inline-flex items-center gap-2 text-xs text-white/60 pr-3 ml-2">
              <SlidersHorizontal size={14} />
              Filter
            </span>
            <span className="h-6 w-px bg-white/10" />
            {filters.map((f, i) => (
              <button
                key={f}
                className={
                  i === 0
                    ? "px-4 py-2 rounded-full text-xs bg-white text-black font-medium"
                    : "px-4 py-2 rounded-full text-xs text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors"
                }
              >
                {f}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2 text-xs text-white/60 pr-2">
              <span>{wheels.length} results</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wheels.map((w) => (
              <WheelCard key={w.id} wheel={w} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
