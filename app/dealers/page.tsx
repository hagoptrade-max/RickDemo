import { PageHero } from "@/components/page-hero";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Locations · Lone Star Wheel & Tire Co." };

const locations = [
  {
    name: "Fort Worth · Flagship",
    address: "4218 Alliance Blvd, Fort Worth, TX 76177",
    phone: "(972) 555-0187",
    hours: "Mon–Sat · 7a–7p CT",
    flag: true,
  },
  {
    name: "Houston",
    address: "8420 North Loop E, Houston, TX 77029",
    phone: "(713) 555-0112",
    hours: "Mon–Sat · 7a–7p CT",
  },
  {
    name: "San Antonio",
    address: "1210 SW Military Dr, San Antonio, TX 78221",
    phone: "(210) 555-0447",
    hours: "Mon–Sat · 7a–7p CT",
  },
  {
    name: "Amarillo",
    address: "2400 E Amarillo Blvd, Amarillo, TX 79107",
    phone: "(806) 555-0093",
    hours: "Mon–Fri · 7a–6p CT",
  },
  {
    name: "Lubbock",
    address: "5820 66th St, Lubbock, TX 79424",
    phone: "(806) 555-0201",
    hours: "Mon–Sat · 8a–6p CT",
  },
  {
    name: "Oklahoma City",
    address: "3900 W I-40 Service Rd, OKC, OK 73108",
    phone: "(405) 555-0180",
    hours: "Mon–Sat · 7a–6p CT",
  },
];

export default function DealersPage() {
  return (
    <>
      <PageHero
        kicker="Nationwide · Rooted in Texas"
        title={
          <>
            Six shops. <br />
            <span className="text-amber-light">One handshake.</span>
          </>
        }
        description="Six full-service locations across Texas and Oklahoma, plus 240+ certified installation partners nationwide."
        image="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "Locations" }]}
      />

      <section className="py-16 md:py-20 paper-texture">
        <div className="container-x">
          <div className="bg-bone-50 border-2 border-coal-900 rounded-md p-4 md:p-5 flex flex-col md:flex-row items-stretch gap-3 mb-10 shadow-card">
            <label className="flex-1 flex flex-col rounded-md px-4 py-2.5 border-2 border-coal-900 bg-bone-50">
              <span className="text-[10px] uppercase tracking-widest font-bold text-barn">
                Zip Code
              </span>
              <input
                placeholder="76177"
                className="appearance-none bg-transparent text-coal-950 outline-none pt-1 text-sm font-bold"
              />
            </label>
            <label className="flex-1 flex flex-col rounded-md px-4 py-2.5 border-2 border-coal-900 bg-bone-50">
              <span className="text-[10px] uppercase tracking-widest font-bold text-barn">
                Service
              </span>
              <select className="appearance-none bg-transparent text-coal-950 outline-none pt-1 text-sm font-bold">
                <option>Installation</option>
                <option>Alignment</option>
                <option>Consultation</option>
                <option>Fleet Service</option>
              </select>
            </label>
            <button className="btn-primary md:self-stretch">
              Find Nearest Shop
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {locations.map((d) => (
              <div key={d.name} className="card-rugged card-rugged-hover p-6">
                <div className="flex items-center gap-2 mb-2">
                  {d.flag && (
                    <span className="badge bg-flag-red text-bone-50">
                      ★ Flagship
                    </span>
                  )}
                  <span className="badge bg-bone-200 text-coal-950 border-2 border-coal-900/25">
                    Certified
                  </span>
                </div>
                <h3 className="h-display text-2xl text-coal-950">{d.name}</h3>
                <ul className="mt-5 space-y-3 text-sm">
                  <li className="flex gap-3 text-coal-800">
                    <MapPin size={14} className="mt-0.5 text-barn shrink-0" />
                    {d.address}
                  </li>
                  <li className="flex gap-3 text-coal-800">
                    <Phone size={14} className="mt-0.5 text-barn shrink-0" />
                    <a href={`tel:${d.phone.replace(/\D/g, "")}`} className="font-bold hover:text-coal-950">
                      {d.phone}
                    </a>
                  </li>
                  <li className="flex gap-3 text-coal-800">
                    <Clock size={14} className="mt-0.5 text-barn shrink-0" />
                    {d.hours}
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-barn hover:text-coal-950 group"
                >
                  Book Installation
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
