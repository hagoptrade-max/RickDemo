import { PageHero } from "@/components/page-hero";
import { TireCard } from "@/components/tire-card";
import { tires } from "@/lib/data";
import { SlidersHorizontal } from "lucide-react";

export const metadata = { title: "Heavy-Duty Tires · Lone Star Wheel & Tire Co." };

const filters = [
  "All",
  "All-Terrain",
  "Mud-Terrain",
  "Highway",
  "Commercial",
  "17\"",
  "18\"",
  "20\"",
  "22.5\"",
];

export default function TiresPage() {
  return (
    <>
      <PageHero
        kicker="Rubber That Works"
        title={
          <>
            Heavy-duty tires,<br />
            <span className="text-amber-light">every mile earned.</span>
          </>
        }
        description="Michelin, Toyo, BFGoodrich, Cooper, Goodyear, Continental — every major name, stocked deep. All-terrains for the ranch, muds for the trail, commercial for the fleet."
        image="https://images.unsplash.com/photo-1600661653561-629509216d81?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "Tires" }]}
      />

      <section className="py-16 md:py-20 paper-texture">
        <div className="container-x">
          <div className="bg-bone-50 border-2 border-coal-900 rounded-md p-4 flex flex-wrap items-center gap-2 mb-10 shadow-card">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-coal-950 pr-3 pl-2">
              <SlidersHorizontal size={14} />
              Filter
            </span>
            <span className="h-6 w-px bg-coal-900/25" />
            {filters.map((f, i) => (
              <button
                key={f}
                className={
                  i === 0
                    ? "px-4 py-2 rounded-md text-xs font-bold uppercase tracking-widest bg-coal-950 text-bone-50"
                    : "px-4 py-2 rounded-md text-xs font-bold uppercase tracking-widest text-coal-700 hover:text-coal-950 hover:bg-bone-200 transition-colors"
                }
              >
                {f}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2 text-xs text-coal-600 pr-2 font-medium">
              <span>{tires.length} in stock</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tires.map((t) => (
              <TireCard key={t.id} tire={t} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
