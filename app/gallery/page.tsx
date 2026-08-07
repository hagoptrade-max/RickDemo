import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { galleryImages } from "@/lib/data";

export const metadata = { title: "Gallery · APEX" };

export default function GalleryPage() {
  return (
    <>
      <PageHero
        kicker="Editorial"
        title={
          <>
            The APEX{" "}
            <span className="italic font-light text-white/60">archive.</span>
          </>
        }
        description="Original photography from our studio, the field, and our customers around the world."
        image="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="pb-24">
        <div className="container-x">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {galleryImages.map((src, i) => {
              const heights = ["aspect-[4/5]", "aspect-[3/4]", "aspect-[1/1]", "aspect-[4/6]"];
              const cls = heights[i % heights.length];
              return (
                <div
                  key={src}
                  className={`relative ${cls} rounded-3xl overflow-hidden break-inside-avoid group border border-white/[0.06]`}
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
