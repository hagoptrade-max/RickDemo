import { PageHero } from "@/components/page-hero";
import { AccessoryCard } from "@/components/accessory-card";
import { accessories } from "@/lib/data";
import { SlidersHorizontal } from "lucide-react";

export const metadata = { title: "Truck Accessories · Lone Star Wheel & Tire Co." };

const filters = [
  "All",
  "Jacks",
  "Lift Kits",
  "Recovery",
  "Lighting",
  "Air Compressors",
  "Toolboxes",
  "USA Made",
];

export default function AccessoriesPage() {
  return (
    <>
      <PageHero
        kicker="Truck Accessories · Recovery Gear"
        title={
          <>
            Everything else your <br className="hidden md:block" />
            <span className="text-amber-light">truck deserves.</span>
          </>
        }
        description="Hi-Lift jacks. Warn winches. Rough Country lift kits. Rigid LED bars. VIAIR compressors. UWS toolboxes. The stuff working trucks are actually made of."
        image="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "Accessories" }]}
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
              <span>{accessories.length} in stock</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {accessories.map((a) => (
              <AccessoryCard key={a.id} item={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
