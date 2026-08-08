"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Search, ShoppingCart, Menu, X, Phone, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const primaryLinks = [
  { href: "/wheels", label: "Wheels" },
  { href: "/tires", label: "Tires" },
  { href: "/accessories", label: "Accessories" },
  { href: "/jacks", label: "Jacks & Lifts" },
  { href: "/brands", label: "Brands" },
  { href: "/vehicle-finder", label: "Shop By Truck" },
];

const secondaryLinks = [
  { href: "/financing", label: "Financing" },
  { href: "/about", label: "About" },
  { href: "/dealers", label: "Locations" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-shadow duration-300 border-b-2",
          scrolled
            ? "bg-bone-50 border-coal-900 shadow-[0_4px_20px_rgba(15,10,5,0.1)]"
            : "bg-bone-100 border-coal-900/80"
        )}
      >
        {/* Top bar with logo + search + cart */}
        <div className="container-x flex items-center justify-between gap-4 py-4">
          <Link href="/" className="flex items-center gap-3">
            <LogoMark />
            <div className="leading-tight">
              <div className="h-display text-xl font-normal text-coal-950 tracking-tight">
                LONE STAR
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-barn">
                Wheel & Tire Co.
              </div>
            </div>
          </Link>

          {/* Search center */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-6">
            <div className="w-full flex items-stretch border-2 border-coal-900 rounded-md overflow-hidden bg-bone-50">
              <div className="flex items-center pl-4 pr-2 text-coal-600">
                <Search size={16} className="stroke-[2.5]" />
              </div>
              <input
                type="search"
                placeholder="Search wheels, tires, jacks, or your truck..."
                className="flex-1 bg-transparent py-2.5 px-2 text-sm placeholder:text-coal-500 outline-none"
              />
              <button className="bg-coal-900 hover:bg-coal-800 text-bone-100 px-5 text-[11px] font-bold uppercase tracking-widest transition-colors">
                Search
              </button>
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <a
              href="tel:9725550187"
              className="hidden lg:inline-flex items-center gap-2 text-coal-900 hover:text-barn transition-colors border-2 border-coal-900 rounded-md px-3 py-2"
            >
              <Phone size={14} className="stroke-[2.5]" />
              <div className="leading-tight text-left">
                <div className="text-[9px] uppercase tracking-widest text-coal-500 font-semibold">
                  Talk to a Pro
                </div>
                <div className="text-[13px] font-bold">(972) 555-0187</div>
              </div>
            </a>
            <Link
              href="/cart"
              className="relative inline-flex items-center gap-2 bg-coal-900 hover:bg-coal-800 text-bone-100 rounded-md px-4 py-2.5 transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart size={16} className="stroke-[2.5]" />
              <span className="hidden sm:inline text-[12px] font-bold uppercase tracking-widest">
                Cart
              </span>
              <span className="absolute -top-1.5 -right-1.5 h-5 min-w-5 px-1 bg-barn text-bone-50 text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-bone-100">
                2
              </span>
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border-2 border-coal-900 text-coal-900"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>

        {/* Bottom nav rail */}
        <nav className="hidden lg:block border-t border-coal-900/15 bg-bone-50/60">
          <div className="container-x flex items-center justify-between">
            <ul className="flex items-center gap-0">
              {primaryLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="relative inline-flex items-center px-4 py-3 text-[12px] font-bold uppercase tracking-widest text-coal-900 hover:text-barn transition-colors group"
                  >
                    {l.label}
                    <span className="absolute left-4 right-4 -bottom-px h-0.5 bg-barn scale-x-0 group-hover:scale-x-100 origin-left transition-transform" />
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex items-center gap-0">
              {secondaryLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex items-center px-4 py-3 text-[11px] font-semibold uppercase tracking-widest text-coal-600 hover:text-coal-900 transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[60] transition-opacity duration-300 lg:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-coal-950/70"
        />
        <div
          className={cn(
            "absolute right-0 top-0 h-full w-[min(420px,92vw)] bg-bone-50 border-l-2 border-coal-900 transform transition-transform duration-300",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between p-5 border-b-2 border-coal-900">
            <div className="flex items-center gap-3">
              <LogoMark />
              <span className="h-display text-lg">LONE STAR</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="h-10 w-10 rounded-md border-2 border-coal-900 flex items-center justify-center"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>
          <ul className="p-2">
            {[...primaryLinks, ...secondaryLinks].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between px-4 py-4 rounded-md hover:bg-bone-200 text-base font-bold uppercase tracking-wider"
                >
                  {l.label}
                  <ChevronRight size={16} className="text-coal-500" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="px-4 pb-6">
            <a href="tel:9725550187" className="btn-primary w-full">
              <Phone size={14} /> (972) 555-0187
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

function LogoMark() {
  return (
    <span className="relative inline-flex h-11 w-11 items-center justify-center bg-coal-950 border-2 border-coal-950 rounded-sm shadow-hardBtn">
      <span className="text-amber-light text-2xl leading-none font-bold" aria-hidden>
        ★
      </span>
    </span>
  );
}
