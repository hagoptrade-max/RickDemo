import { PageHero } from "@/components/page-hero";
import { VehicleFinder } from "@/components/vehicle-finder";
import { WheelCard } from "@/components/wheel-card";
import { TireCard } from "@/components/tire-card";
import { wheels, tires } from "@/lib/data";

export const metadata = { title: "Shop By Truck · Lone Star Wheel & Tire Co." };

export default function VehicleFinderPage() {
  return (
    <>
      <PageHero
        kicker="Guaranteed Fitment"
        title={
          <>
            Tell us what you drive.<br />
            <span className="text-amber-light">We'll tell you what fits.</span>
          </>
        }
        description="Every wheel checked for offset, bolt pattern, hub bore, and clearance against your truck's factory specs. If it doesn't fit, we cover the return shipping."
        image="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "Shop By Truck" }]}
      />

      <section className="py-16 md:py-20 paper-texture">
        <div className="container-x">
          <div className="max-w-3xl mx-auto -mt-16 relative z-10">
            <VehicleFinder />
          </div>

          <div className="mt-20">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="kicker mb-2">
                  <span>★</span> Sample Fitment · F-350 Super Duty
                </p>
                <h2 className="h-display text-3xl md:text-4xl">
                  Wheels for your rig
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {wheels.slice(0, 6).map((w) => (
                <WheelCard key={w.id} wheel={w} />
              ))}
            </div>
          </div>

          <div className="mt-20">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="kicker mb-2">
                  <span>★</span> Matched Sizes
                </p>
                <h2 className="h-display text-3xl md:text-4xl">Tires that fit</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
