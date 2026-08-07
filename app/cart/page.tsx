import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { wheels } from "@/lib/data";
import { formatUSD } from "@/lib/utils";
import { ArrowRight, Minus, Plus, X } from "lucide-react";

export const metadata = { title: "Cart · APEX" };

export default function CartPage() {
  const items = wheels.slice(0, 2).map((w, i) => ({
    ...w,
    qty: i === 0 ? 4 : 1,
  }));
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = 0;
  const tax = Math.round(subtotal * 0.0725);
  const total = subtotal + shipping + tax;

  return (
    <>
      <PageHero
        kicker="Your build"
        title={
          <>
            Cart{" "}
            <span className="italic font-light text-white/60">
              · {items.reduce((s, i) => s + i.qty, 0)} items
            </span>
          </>
        }
        description="Review your selections. Fitment has been verified for your vehicle."
        image="https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="pb-24">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            {items.map((it) => (
              <div key={it.id} className="card p-4 sm:p-6 flex gap-5">
                <div className="relative h-28 w-28 sm:h-36 sm:w-36 rounded-2xl overflow-hidden shrink-0">
                  <Image
                    src={it.image}
                    alt={it.model}
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.22em] text-white/50">
                        {it.brand} · {it.size}
                      </div>
                      <div className="mt-1 font-display text-lg font-medium">
                        {it.model}
                      </div>
                      <div className="text-xs text-white/60">{it.finish}</div>
                    </div>
                    <button className="h-9 w-9 rounded-full hover:bg-white/[0.06] flex items-center justify-center text-white/60 hover:text-white">
                      <X size={16} />
                    </button>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-2">
                      <button className="h-8 w-8 rounded-full hover:bg-white/[0.06] flex items-center justify-center">
                        <Minus size={12} />
                      </button>
                      <span className="w-6 text-center text-xs">{it.qty}</span>
                      <button className="h-8 w-8 rounded-full hover:bg-white/[0.06] flex items-center justify-center">
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="font-display font-semibold">
                      {formatUSD(it.price * it.qty)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="glass-strong rounded-3xl p-6 md:p-8 sticky top-28">
              <div className="text-[11px] uppercase tracking-[0.22em] text-white/50 mb-6">
                Order Summary
              </div>
              <dl className="space-y-3 text-sm">
                <Row label="Subtotal" value={formatUSD(subtotal)} />
                <Row label="Shipping" value="Free" />
                <Row label="Mounting" value="Complimentary" />
                <Row label="Tax (est.)" value={formatUSD(tax)} />
                <div className="divider-line my-4" />
                <div className="flex justify-between items-baseline">
                  <span className="text-white/70">Total</span>
                  <span className="font-display text-2xl font-semibold">
                    {formatUSD(total)}
                  </span>
                </div>
                <div className="text-xs text-white/50">
                  or {formatUSD(Math.round(total / 12))}/mo with 0% financing
                </div>
              </dl>

              <button className="btn-primary w-full justify-center mt-8 group">
                Secure Checkout
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>
              <Link
                href="/wheels"
                className="mt-3 inline-flex items-center justify-center w-full text-xs text-white/60 hover:text-white"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-white/70">
      <span>{label}</span>
      <span className="text-white">{value}</span>
    </div>
  );
}
