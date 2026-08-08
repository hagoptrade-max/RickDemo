import Image from "next/image";
import { PageHero } from "@/components/page-hero";

export const metadata = { title: "Our Story · Lone Star Wheel & Tire Co." };

const stats = [
  { n: "1987", l: "Family founded" },
  { n: "38 yrs", l: "Same last name on the door" },
  { n: "142k+", l: "Trucks outfitted" },
  { n: "4.9★", l: "Verified customer rating" },
];

const pillars = [
  {
    title: "American First — Whenever We Can",
    body: "We buy American whenever we can, and clearly label the country of origin when we can't. American Force, Alcoa, Method, Hi-Lift, Warn, Rough Country — the good stuff.",
  },
  {
    title: "Real People. Real Phone Numbers.",
    body: "You'll never get a chatbot on our line. Every technician has 15+ years of experience. Call once, and Larry, Terri, or Marcus will remember your truck.",
  },
  {
    title: "The Guarantee is the Handshake",
    body: "5-year wheel warranty. Lifetime fitment guarantee. Free returns if it doesn't fit. Free mounting on packages. We'd rather lose money than lose a neighbor.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="Family Owned · Since 1987"
        title={
          <>
            One family. Three generations. <br />
            <span className="text-amber-light">Same handshake.</span>
          </>
        }
        description="Lone Star Wheel & Tire Co. started in 1987 in a two-bay garage off I-820 in Fort Worth. Same family runs it today. Same neighbors keep coming back."
        image="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "About" }]}
      />

      <section className="py-16 md:py-24 paper-texture">
        <div className="container-x">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            {stats.map((s) => (
              <div
                key={s.l}
                className="card-rugged p-8"
              >
                <div className="h-display text-4xl md:text-5xl text-coal-950">
                  {s.n}
                </div>
                <div className="mt-3 text-[10px] uppercase tracking-widest font-bold text-barn">
                  {s.l}
                </div>
              </div>
            ))}
          </div>

          <div className="relative aspect-[21/9] border-2 border-coal-900 overflow-hidden mb-20">
            <Image
              src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=2400&q=80"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-coal-950 via-coal-950/40 to-transparent" />
            <div className="absolute left-8 md:left-16 bottom-8 md:bottom-16 max-w-2xl">
              <p className="kicker text-amber-light">
                <span>★</span> Fort Worth, Texas
              </p>
              <h2 className="mt-3 h-display text-display text-bone-50 text-balance">
                4218 Alliance Blvd.<br />
                <span className="italic font-normal font-serif normal-case tracking-tight text-amber-light">
                  Drop in anytime.
                </span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pillars.map((p, i) => (
              <div key={i} className="card-rugged p-8">
                <div className="text-[10px] uppercase tracking-widest text-barn font-bold">
                  0{i + 1} · The Way We Do It
                </div>
                <h3 className="mt-6 h-display text-2xl text-coal-950">
                  {p.title}
                </h3>
                <p className="mt-4 text-coal-600">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
