import { PageHero } from "@/components/page-hero";
import { WheelCard } from "@/components/wheel-card";
import { wheels } from "@/lib/data";
import { SlidersHorizontal } from "lucide-react";

export const metadata = { title: "Commercial Wheels · Lone Star Wheel & Tire Co." };

const filters = [
  "All",
  "Dually",
  "HD Pickup",
  "Off-Road",
  "Commercial",
  "20\"",
  "22\"",
  "24\"",
  "USA Made",
];

export default function WheelsPage() {
  return (
    <>
      <PageHero
        kicker="Commercial · HD · Dually · Off-Road"
        title={
          <>
            Wheels that show up when <br className="hidden md:block" />
            <span className="text-amber-light">Monday morning does.</span>
          </>
        }
        description="Built in America. Load-rated for real work. From polished 22.5s on your rig to matte black off-roads for the ranch — every fitment guaranteed."
        image="https://images.unsplash.com/photo-1626668893632-6f3a4466d109?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "Wheels" }]}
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
              <span>{wheels.length} in stock</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {wheels.map((w) => (
              <WheelCard key={w.id} wheel={w} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
