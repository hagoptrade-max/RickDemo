"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Search, ShoppingBag, Menu, X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/wheels", label: "Wheels" },
  { href: "/tires", label: "Tires" },
  { href: "/brands", label: "Brands" },
  { href: "/vehicle-finder", label: "Shop By Vehicle" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-4"
        )}
      >
        <div className="container-x">
          <nav
            className={cn(
              "flex items-center justify-between rounded-full border transition-all duration-500",
              scrolled
                ? "bg-black/60 border-white/10 backdrop-blur-2xl px-4 py-2 shadow-glass"
                : "bg-white/[0.02] border-white/[0.06] backdrop-blur-xl px-5 py-3"
            )}
          >
            <Link
              href="/"
              className="flex items-center gap-2 pl-2 pr-4 group"
              aria-label="APEX home"
            >
              <LogoMark />
              <span className="font-display text-[1.1rem] font-semibold tracking-tight">
                APEX
              </span>
            </Link>

            <ul className="hidden lg:flex items-center gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="relative px-3 py-2 text-[13px] text-white/70 hover:text-white transition-colors rounded-full"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-1">
              <button
                className="hidden sm:inline-flex items-center justify-center h-9 w-9 rounded-full text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors"
                aria-label="Search"
              >
                <Search size={17} />
              </button>
              <Link
                href="/cart"
                className="relative inline-flex items-center justify-center h-9 w-9 rounded-full text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={17} />
                <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full text-[10px] font-medium bg-accent text-white flex items-center justify-center">
                  2
                </span>
              </Link>
              <button
                onClick={() => setOpen(true)}
                className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-full text-white/80 hover:text-white hover:bg-white/[0.06] transition-colors ml-1"
                aria-label="Open menu"
              >
                <Menu size={18} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[60] transition-opacity duration-500 lg:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-black/70 backdrop-blur-md"
        />
        <div
          className={cn(
            "absolute right-0 top-0 h-full w-[min(420px,92vw)] bg-ink-950 border-l border-white/[0.06] transform transition-transform duration-500",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
            <div className="flex items-center gap-2">
              <LogoMark />
              <span className="font-display font-semibold">APEX</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-white/[0.06]"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>
          <ul className="p-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between px-4 py-4 rounded-2xl hover:bg-white/[0.04] text-lg font-medium"
                >
                  {l.label}
                  <ChevronRight size={18} className="text-white/40" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="px-6 pt-4">
            <Link
              href="/vehicle-finder"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Search Vehicle
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function LogoMark() {
  return (
    <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-white/[0.14] to-white/[0.04] border border-white/10 overflow-hidden">
      <span className="absolute inset-[3px] rounded-full border border-white/25" />
      <span className="absolute inset-[8px] rounded-full bg-white/80" />
      <span className="absolute inset-[11px] rounded-full bg-black" />
    </span>
  );
}
