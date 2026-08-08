import { Phone, Truck } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="relative bg-coal-950 text-bone-100 border-b-2 border-barn">
      <div className="container-x flex items-center justify-between gap-4 py-2 text-[11px] sm:text-xs uppercase tracking-widest">
        <div className="flex items-center gap-2 font-semibold">
          <span aria-hidden className="text-base leading-none">★</span>
          <span className="hidden sm:inline">Made in the USA</span>
          <span className="sm:hidden">USA Made</span>
          <span className="text-bone-300 hidden md:inline">
            · Free Shipping Over $99
          </span>
          <span className="text-bone-300 hidden lg:inline">
            · Family Owned Since 1987
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="tel:9725550187"
            className="inline-flex items-center gap-1.5 font-bold text-amber-light hover:text-amber transition-colors"
          >
            <Phone size={12} className="stroke-[2.5]" />
            <span className="hidden sm:inline">(972) 555-0187</span>
            <span className="sm:hidden">Call</span>
          </a>
          <span className="hidden md:inline-flex items-center gap-1.5 text-bone-300">
            <Truck size={12} />
            Ships from Ft. Worth, TX
          </span>
        </div>
      </div>
    </div>
  );
}
