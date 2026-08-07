import { PageHero } from "@/components/page-hero";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Dealer Locator · APEX" };

const dealers = [
  {
    name: "APEX Los Angeles · Flagship",
    address: "5820 Sepulveda Blvd, Van Nuys, CA 91411",
    phone: "(818) 555-2739",
    hours: "Mon-Sat · 8a-8p",
  },
  {
    name: "APEX Orange County",
    address: "27128 Paseo Espada, San Juan Capistrano, CA",
    phone: "(949) 555-0022",
    hours: "Mon-Sat · 9a-7p",
  },
  {
    name: "APEX Scottsdale",
    address: "15678 N Hayden Rd, Scottsdale, AZ 85260",
    phone: "(480) 555-4110",
    hours: "Mon-Fri · 8a-6p",
  },
  {
    name: "APEX Miami",
    address: "3400 NE 2nd Ave, Miami, FL 33137",
    phone: "(305) 555-0011",
    hours: "Mon-Sat · 9a-7p",
  },
  {
    name: "APEX Dallas",
    address: "3699 McKinney Ave, Dallas, TX 75204",
    phone: "(214) 555-8891",
    hours: "Mon-Fri · 8a-7p",
  },
  {
    name: "APEX New York",
    address: "150 Greenwich St, New York, NY 10007",
    phone: "(212) 555-1988",
    hours: "Mon-Sat · 10a-8p",
  },
];

export default function DealersPage() {
  return (
    <>
      <PageHero
        kicker="Nationwide"
        title={
          <>
            Certified{" "}
            <span className="italic font-light text-white/60">
              installers.
            </span>
          </>
        }
        description="Six flagship showrooms and 200+ authorized installation partners across the U.S."
        image="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="pb-24">
        <div className="container-x">
          <div className="glass rounded-3xl p-4 flex flex-col md:flex-row items-stretch gap-3 mb-10">
            <label className="flex-1 flex flex-col rounded-2xl px-4 py-3 border border-white/10 bg-white/[0.03]">
              <span className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                Zip code
              </span>
              <input
                placeholder="90210"
                className="appearance-none bg-transparent text-white outline-none pt-1 text-sm"
              />
            </label>
            <label className="flex-1 flex flex-col rounded-2xl px-4 py-3 border border-white/10 bg-white/[0.03]">
              <span className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                Service
              </span>
              <select className="appearance-none bg-transparent text-white outline-none pt-1 text-sm">
                <option className="bg-ink-900">Installation</option>
                <option className="bg-ink-900">Alignment</option>
                <option className="bg-ink-900">Consultation</option>
              </select>
            </label>
            <button className="btn-primary md:self-stretch">
              Find nearest
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dealers.map((d) => (
              <div key={d.name} className="card p-6 hover:border-white/20 transition-colors">
                <div className="text-[10px] uppercase tracking-[0.22em] text-white/50">
                  {d.name.includes("Flagship") ? "Flagship" : "Certified"}
                </div>
                <h3 className="mt-2 font-display text-xl font-medium">
                  {d.name}
                </h3>
                <ul className="mt-6 space-y-3 text-sm">
                  <li className="flex gap-3 text-white/75">
                    <MapPin size={14} className="mt-0.5 text-white/50 shrink-0" />
                    {d.address}
                  </li>
                  <li className="flex gap-3 text-white/75">
                    <Phone size={14} className="mt-0.5 text-white/50 shrink-0" />
                    {d.phone}
                  </li>
                  <li className="flex gap-3 text-white/75">
                    <Clock size={14} className="mt-0.5 text-white/50 shrink-0" />
                    {d.hours}
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm text-white group"
                >
                  Book installation
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
