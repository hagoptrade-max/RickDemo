import { PageHero } from "@/components/page-hero";
import { VehicleFinder } from "@/components/vehicle-finder";
import { WheelCard } from "@/components/wheel-card";
import { TireCard } from "@/components/tire-card";
import { wheels, tires } from "@/lib/data";

export const metadata = { title: "Vehicle Finder · APEX" };

export default function VehicleFinderPage() {
  return (
    <>
      <PageHero
        kicker="Precision · Fitment"
        title={
          <>
            Find wheels that{" "}
            <span className="italic font-light text-white/60">
              fit perfectly.
            </span>
          </>
        }
        description="Enter your vehicle to see verified, in-stock wheels and tires — with load ratings, offsets, and clearance checked."
        image="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="pb-24">
        <div className="container-x">
          <div className="max-w-3xl mx-auto -mt-8">
            <VehicleFinder />
          </div>

          <div className="mt-24">
            <div className="flex items-end justify-between mb-8">
              <h2 className="font-display text-3xl md:text-4xl">
                Suggested wheels
              </h2>
              <span className="text-xs text-white/50 uppercase tracking-[0.22em]">
                Sample fitment · 2024 M4
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wheels.slice(0, 6).map((w) => (
                <WheelCard key={w.id} wheel={w} />
              ))}
            </div>
          </div>

          <div className="mt-24">
            <div className="flex items-end justify-between mb-8">
              <h2 className="font-display text-3xl md:text-4xl">
                Matched tires
              </h2>
              <span className="text-xs text-white/50 uppercase tracking-[0.22em]">
                Compatible sizes
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tires.slice(0, 6).map((t) => (
                <TireCard key={t.id} tire={t} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
