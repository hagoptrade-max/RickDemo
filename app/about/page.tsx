import Image from "next/image";
import { PageHero } from "@/components/page-hero";

export const metadata = { title: "About · APEX" };

const stats = [
  { n: "2011", l: "Founded in Los Angeles" },
  { n: "38k+", l: "Vehicles fitted" },
  { n: "35", l: "Elite brand partners" },
  { n: "4.9★", l: "Average review score" },
];

const pillars = [
  {
    title: "Fitment is engineering, not opinion",
    body: "We verify offset, clearance, hub bore, and load rating for every order against factory data — because a beautiful wheel that doesn't fit isn't beautiful.",
  },
  {
    title: "Curation over catalog",
    body: "You won't find fifty forgettable brands here. Every manufacturer we carry earned it — through metallurgy, weight, and finish quality.",
  },
  {
    title: "Service that outlasts the tread",
    body: "We stand behind the products we sell for the life of the vehicle. Real people, real phone numbers, real expertise.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="Since 2011"
        title={
          <>
            We build the way we{" "}
            <span className="italic font-light text-white/60">drive.</span>
          </>
        }
        description="APEX started in a two-bay garage in Van Nuys. Fifteen years later, we're still obsessed with the same three details: fitment, finish, and follow-through."
        image="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="pb-24">
        <div className="container-x">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
            {stats.map((s) => (
              <div
                key={s.l}
                className="card p-8 hover:border-white/20 transition-colors"
              >
                <div className="font-display text-4xl md:text-5xl font-semibold">
                  {s.n}
                </div>
                <div className="mt-3 text-xs uppercase tracking-[0.2em] text-white/50">
                  {s.l}
                </div>
              </div>
            ))}
          </div>

          {/* Editorial image */}
          <div className="relative aspect-[21/9] rounded-[2rem] overflow-hidden mb-24">
            <Image
              src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=2400&q=80"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute left-8 md:left-16 bottom-8 md:bottom-16 max-w-2xl">
              <div className="kicker mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-electric" />
                Studio · Los Angeles
              </div>
              <h2 className="font-display text-display font-semibold text-balance">
                Every wheel photographed.
                <br />
                <span className="italic font-light text-white/70">
                  Every build documented.
                </span>
              </h2>
            </div>
          </div>

          {/* Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <div key={i} className="card p-8">
                <div className="text-[10px] uppercase tracking-[0.22em] text-white/50">
                  0{i + 1} · Pillar
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium">
                  {p.title}
                </h3>
                <p className="mt-4 text-sm text-white/60 max-w-xs">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
