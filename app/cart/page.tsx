import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { wheels, accessories } from "@/lib/data";
import { formatUSD } from "@/lib/utils";
import { ArrowRight, Minus, Plus, X, ShieldCheck, Truck, Wrench } from "lucide-react";

export const metadata = { title: "Cart · Lone Star Wheel & Tire Co." };

export default function CartPage() {
  const items = [
    { ...wheels[0], qty: 4 },
    { ...accessories[0], qty: 1 },
  ];
  const subtotal = items.reduce((sum, i: any) => sum + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.0825);
  const total = subtotal + tax;

  return (
    <>
      <PageHero
        kicker="Your Build"
        title={
          <>
            Cart · <span className="text-amber-light">{items.reduce((s: number, i: any) => s + i.qty, 0)} items</span>
          </>
        }
        description="Fitment verified. Ready to ship from Fort Worth."
        image="https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "Cart" }]}
      />

      <section className="py-16 md:py-20 paper-texture">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            {items.map((it: any) => (
              <div key={it.id} className="card-rugged p-5 flex gap-5">
                <div className="relative h-28 w-28 sm:h-36 sm:w-36 border-2 border-coal-900 overflow-hidden shrink-0">
                  <Image
                    src={it.image}
                    alt={it.name || it.model}
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-barn font-bold">
                        {it.brand} {it.size ? `· ${it.size}` : ""}
                      </div>
                      <div className="mt-1 h-display text-xl text-coal-950">
                        {it.name || it.model}
                      </div>
                      {it.finish && (
                        <div className="text-xs text-coal-600">{it.finish}</div>
                      )}
                    </div>
                    <button className="h-9 w-9 rounded-md hover:bg-bone-200 flex items-center justify-center text-coal-500 hover:text-coal-950">
                      <X size={16} />
                    </button>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center gap-1 rounded-md border-2 border-coal-900 bg-bone-50 px-2">
                      <button className="h-9 w-9 rounded-md hover:bg-bone-200 flex items-center justify-center">
                        <Minus size={12} />
                      </button>
                      <span className="w-6 text-center text-sm font-bold">
                        {it.qty}
                      </span>
                      <button className="h-9 w-9 rounded-md hover:bg-bone-200 flex items-center justify-center">
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="h-display text-xl text-coal-950">
                      {formatUSD(it.price * it.qty)}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Link
              href="/wheels"
              className="btn-outline w-full justify-center"
            >
              Add More Gear
            </Link>
          </div>

          <div className="lg:col-span-4">
            <div className="card-rugged p-6 md:p-8 sticky top-32">
              <div className="text-[11px] uppercase tracking-widest font-bold text-barn mb-6">
                Order Summary
              </div>
              <dl className="space-y-3 text-sm">
                <Row label="Subtotal" value={formatUSD(subtotal)} />
                <Row label="Shipping" value="FREE" strong />
                <Row label="Mounting" value="Complimentary" strong />
                <Row label="Tax (TX 8.25%)" value={formatUSD(tax)} />
                <div className="divider-dashed my-4" />
                <div className="flex justify-between items-baseline">
                  <span className="text-coal-600 uppercase text-xs font-bold tracking-widest">
                    Total
                  </span>
                  <span className="h-display text-3xl text-coal-950">
                    {formatUSD(total)}
                  </span>
                </div>
                <div className="text-xs text-coal-600">
                  or{" "}
                  <span className="text-coal-950 font-bold">
                    {formatUSD(Math.round(total / 12))}
                  </span>
                  /mo with 0% financing · Klarna, Affirm, Snap
                </div>
              </dl>

              <button className="btn-primary w-full justify-center mt-8 group">
                Secure Checkout
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>

              <div className="mt-6 grid grid-cols-3 gap-2">
                {[
                  { icon: Truck, label: "Free Ship" },
                  { icon: Wrench, label: "Free Mount" },
                  { icon: ShieldCheck, label: "5-Yr Warr" },
                ].map((p, i) => (
                  <div
                    key={i}
                    className="rounded-md border-2 border-coal-900/15 bg-bone-100 p-3 flex flex-col items-center gap-1.5 text-center"
                  >
                    <p.icon size={14} className="text-barn stroke-[2.5]" />
                    <span className="text-[9px] font-bold uppercase tracking-widest text-coal-900">
                      {p.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex justify-between text-coal-700">
      <span>{label}</span>
      <span className={strong ? "text-flag-red font-bold" : "text-coal-950 font-bold"}>
        {value}
      </span>
    </div>
  );
}
