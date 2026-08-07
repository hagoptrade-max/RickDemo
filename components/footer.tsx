import Link from "next/link";
import { ArrowUpRight, Instagram, Youtube, Facebook } from "lucide-react";

const columns = [
  {
    heading: "Shop",
    links: [
      { label: "Wheels", href: "/wheels" },
      { label: "Tires", href: "/tires" },
      { label: "Brands", href: "/brands" },
      { label: "Vehicle Finder", href: "/vehicle-finder" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Financing", href: "/financing" },
      { label: "FAQ", href: "/faq" },
      { label: "Dealer Locator", href: "/dealers" },
      { label: "Contact", href: "/contact" },
      { label: "Track Order", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Press", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Sustainability", href: "#" },
      { label: "Partners", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-950 mt-32">
      <div className="container-x pt-24 pb-10">
        {/* Big brand headline */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16">
          <div className="max-w-3xl">
            <p className="kicker mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-electric" />
              Built for the road ahead
            </p>
            <h2 className="font-display text-display text-balance">
              Ready to build something{" "}
              <span className="text-white/50">unforgettable</span>?
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/vehicle-finder" className="btn-primary">
              Search Your Vehicle
              <ArrowUpRight size={16} />
            </Link>
            <Link href="/contact" className="btn-ghost">
              Talk to a specialist
            </Link>
          </div>
        </div>

        <div className="divider-line" />

        {/* Columns */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 pt-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-white/20 to-white/[0.03] border border-white/10 overflow-hidden">
                <span className="absolute inset-[3px] rounded-full border border-white/25" />
                <span className="absolute inset-[9px] rounded-full bg-white/80" />
                <span className="absolute inset-[12px] rounded-full bg-black" />
              </span>
              <span className="font-display text-xl font-semibold">APEX</span>
            </div>
            <p className="text-white/60 text-sm max-w-sm">
              Performance wheels, tires, and fitment engineered for every drive.
              Free mounting on kits, financing available, and lifetime support.
            </p>
            <div className="flex items-center gap-2 mt-6">
              {[Instagram, Youtube, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:border-white/30 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-5">
                {col.heading}
              </h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/75 hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-white/40">
          <span>© {new Date().getFullYear()} APEX Wheels & Tires. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
