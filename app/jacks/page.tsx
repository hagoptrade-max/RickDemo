import { PageHero } from "@/components/page-hero";
import { AccessoryCard } from "@/components/accessory-card";
import { accessories } from "@/lib/data";

export const metadata = { title: "Jacks & Lifts · Lone Star Wheel & Tire Co." };

export default function JacksPage() {
  const jacks = accessories.filter((a) => a.category === "jacks" || a.category === "lift-kits");
  return (
    <>
      <PageHero
        kicker="Jacks · Lift Kits · Hydraulics"
        title={
          <>
            Get her up. <br />
            <span className="text-amber-light">Get her home.</span>
          </>
        }
        description={`Hi-Lift jacks. BORA hydraulics. Rough Country lift kits from 2" to 8". Everything you need to lift, tow, and recover.`}
        image="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "Jacks & Lifts" }]}
      />

      <section className="py-16 md:py-20 paper-texture">
        <div className="container-x">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {jacks.map((a) => (
              <AccessoryCard key={a.id} item={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
