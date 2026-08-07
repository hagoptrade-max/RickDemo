import { PageHero } from "@/components/page-hero";
import { TireCard } from "@/components/tire-card";
import { tires } from "@/lib/data";
import { SlidersHorizontal } from "lucide-react";

export const metadata = { title: "Tires · APEX" };

const filters = [
  "All",
  "Performance",
  "All-Season",
  "Off-Road",
  "Touring",
  "18\"",
  "19\"",
  "20\"",
];

export default function TiresPage() {
  return (
    <>
      <PageHero
        kicker="Collection · Tires"
        title={
          <>
            Where compound meets{" "}
            <span className="italic font-light text-white/60">confidence.</span>
          </>
        }
        description="Elite rubber from Michelin, Pirelli, Continental, and more — matched to your driving style."
        image="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=2400&q=80"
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
              <span>{tires.length} results</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tires.map((t) => (
              <TireCard key={t.id} tire={t} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
