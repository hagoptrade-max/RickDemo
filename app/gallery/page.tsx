import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { galleryImages } from "@/lib/data";

export const metadata = { title: "The Yard · Lone Star Wheel & Tire Co." };

export default function GalleryPage() {
  return (
    <>
      <PageHero
        kicker="The Yard"
        title={
          <>
            Trucks. Jobs. <br />
            <span className="text-amber-light">Dirt roads.</span>
          </>
        }
        description="Customer builds and job-site photos from Texas to the Rockies and everywhere in between."
        image="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "The Yard" }]}
      />

      <section className="py-16 md:py-20 paper-texture">
        <div className="container-x">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {galleryImages.map((src, i) => {
              const heights = ["aspect-[4/5]", "aspect-[3/4]", "aspect-[1/1]", "aspect-[4/6]"];
              const cls = heights[i % heights.length];
              return (
                <div
                  key={src}
                  className={`relative ${cls} rounded-md overflow-hidden break-inside-avoid group border-2 border-coal-900 shadow-card`}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
