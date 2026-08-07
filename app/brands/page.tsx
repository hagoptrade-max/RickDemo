import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { brands } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export const metadata = { title: "Brands · APEX" };

export default function BrandsPage() {
  const wheelBrands = brands.filter((b) => b.category === "wheels");
  const tireBrands = brands.filter((b) => b.category === "tires");
  return (
    <>
      <PageHero
        kicker="Curated"
        title={
          <>
            The best brands.{" "}
            <span className="italic font-light text-white/60">
              Nothing else.
            </span>
          </>
        }
        description="We only carry manufacturers we'd install on our own cars."
        image="https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="pb-24">
        <div className="container-x space-y-20">
          <BrandBlock title="Wheel manufacturers" items={wheelBrands} />
          <BrandBlock title="Tire manufacturers" items={tireBrands} />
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
        <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
        <span className="text-xs text-white/50 uppercase tracking-[0.22em]">
          {items.length} partners
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((b) => (
          <Link
            key={b.id}
            href={`/brands/${b.id}`}
            className="group card card-hover block relative aspect-[5/6]"
          >
            <Image
              src={b.image}
              alt={b.name}
              fill
              sizes="(max-width:768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-white/60">
                  {b.category}
                </div>
                <div className="font-display text-3xl mt-1">{b.name}</div>
              </div>
              <span className="h-10 w-10 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight size={14} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
