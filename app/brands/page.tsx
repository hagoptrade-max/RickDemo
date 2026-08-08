import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { brands } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "Brands · Lone Star Wheel & Tire Co." };

export default function BrandsPage() {
  const wheelBrands = brands.filter((b) => b.category === "wheels");
  const tireBrands = brands.filter((b) => b.category === "tires");
  const accBrands = brands.filter((b) => b.category === "accessories");
  return (
    <>
      <PageHero
        kicker="Brands We Bet Our Name On"
        title={
          <>
            The best names<br />
            <span className="text-amber-light">under one roof.</span>
          </>
        }
        description="If it's the best-in-class, we stock it. If it's American-made, we stock it deeper."
        image="https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "Brands" }]}
      />

      <section className="py-16 md:py-20 paper-texture">
        <div className="container-x space-y-20">
          <BrandBlock title="Wheel Manufacturers" items={wheelBrands} />
          <BrandBlock title="Tire Manufacturers" items={tireBrands} />
          <BrandBlock title="Accessory Brands" items={accBrands} />
        </div>
      </section>
    </>
  );
}

function BrandBlock({
  title,
  items,
}: {
  title: string;
  items: typeof brands;
}) {
  return (
    <div>
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="kicker mb-2">
            <span>★</span> {items.length} Partners
          </p>
          <h2 className="h-display text-3xl md:text-4xl">{title}</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((b) => (
          <Link
            key={b.id}
            href={`/brands/${b.id}`}
            className="group card-rugged card-rugged-hover block relative aspect-[5/6]"
          >
            <Image
              src={b.image}
              alt={b.name}
              fill
              sizes="(max-width:768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-coal-950 via-coal-950/25 to-transparent" />
            {b.since && (
              <div className="absolute top-4 left-4 badge bg-amber-dark text-bone-50">
                ★ Est. {b.since}
              </div>
            )}
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-amber-light font-bold">
                  {b.category}
                </div>
                <div className="h-display text-3xl text-bone-50 mt-1">
                  {b.name}
                </div>
              </div>
              <span className="h-11 w-11 bg-bone-50 text-coal-950 border-2 border-bone-50 rounded-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
