import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";

const columns = [
  {
    heading: "Shop",
    links: [
      { label: "Commercial Wheels", href: "/wheels" },
      { label: "Heavy-Duty Tires", href: "/tires" },
      { label: "Truck Accessories", href: "/accessories" },
      { label: "Jacks & Lifts", href: "/jacks" },
      { label: "Shop By Truck", href: "/vehicle-finder" },
      { label: "Brands", href: "/brands" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "Financing Options", href: "/financing" },
      { label: "FAQ", href: "/faq" },
      { label: "Locations", href: "/dealers" },
      { label: "Contact Us", href: "/contact" },
      { label: "Track Order", href: "#" },
      { label: "Returns", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Fleet Program", href: "#" },
      { label: "Dealer Application", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Warranty", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative bg-coal-950 text-bone-200 mt-24">
      {/* Top signup strip */}
      <div className="border-b-2 border-barn">
        <div className="container-x py-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="kicker text-amber-light">
              <span>★</span> Join The Crew
            </div>
            <h3 className="h-display text-4xl md:text-5xl text-bone-50 mt-3">
              Coupons, new drops, and Texas talk — straight to your inbox.
            </h3>
            <p className="text-bone-300 mt-3 max-w-md">
              No spam. Just the good stuff — sales, new arrivals, and stories from the road.
            </p>
          </div>
          <form className="flex flex-col sm:flex-row items-stretch gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 rounded-md bg-bone-50 text-coal-900 px-5 py-4 border-2 border-coal-950 outline-none font-medium"
            />
            <button type="button" className="btn-primary py-4">
              Sign Me Up
            </button>
          </form>
        </div>
      </div>

      {/* Columns */}
      <div className="container-x pt-16 pb-12 grid grid-cols-2 lg:grid-cols-6 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-3">
            <span className="h-12 w-12 flex items-center justify-center bg-bone-50 text-coal-950 rounded-sm border-2 border-bone-50">
              <span className="text-amber-dark text-2xl">★</span>
            </span>
            <div>
              <div className="h-display text-2xl text-bone-50">LONE STAR</div>
              <div className="text-[10px] uppercase tracking-[0.28em] text-amber-light font-bold">
                Wheel & Tire Co.
              </div>
            </div>
          </div>
          <p className="mt-6 text-sm text-bone-300 max-w-sm leading-relaxed">
            Since 1987, we've outfitted work trucks, fleets, and weekend rigs
            from El Paso to Texarkana — with American-made wheels, tires, and
            gear built to keep working.
          </p>

          <ul className="mt-6 space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <MapPin size={14} className="text-amber-light shrink-0" />
              4218 Alliance Blvd, Fort Worth, TX 76177
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-amber-light shrink-0" />
              <a href="tel:9725550187" className="hover:text-bone-50">
                (972) 555-0187
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-amber-light shrink-0" />
              <a href="mailto:howdy@lonestar.example.com" className="hover:text-bone-50">
                howdy@lonestar.example.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock size={14} className="text-amber-light shrink-0" />
              Mon–Sat · 7a–7p CT
            </li>
          </ul>

          <div className="flex items-center gap-2 mt-6">
            {[Facebook, Instagram, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-10 w-10 rounded-md border-2 border-bone-300/30 flex items-center justify-center text-bone-200 hover:text-bone-50 hover:border-bone-100 hover:bg-coal-900 transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.heading}>
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-amber-light mb-5 font-bold">
              {col.heading}
            </h4>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-bone-200 hover:text-bone-50 hover:underline underline-offset-4"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.22em] text-amber-light mb-5 font-bold">
            Payments
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {["Visa", "Amex", "MC", "Disc", "Klarna", "Affirm"].map((p) => (
              <div
                key={p}
                className="text-[10px] font-bold text-bone-100 border-2 border-bone-300/25 rounded-sm py-2 text-center uppercase tracking-wider"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom stamp */}
      <div className="border-t-2 border-bone-300/15">
        <div className="container-x py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-bone-300">
          <div className="flex items-center gap-3">
            <span className="badge bg-flag-red text-bone-50 border border-bone-50/20">
              ★ Made in USA
            </span>
            <span className="badge bg-navy text-bone-50 border border-bone-50/20">
              Veteran Owned
            </span>
            <span className="badge bg-amber-dark text-bone-50 border border-bone-50/20 hidden sm:inline-flex">
              Est. 1987
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span>© {new Date().getFullYear()} Lone Star Wheel & Tire Co.</span>
            <a href="#" className="hover:text-bone-50">Privacy</a>
            <a href="#" className="hover:text-bone-50">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
