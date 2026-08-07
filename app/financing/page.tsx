import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Check, ArrowRight, CreditCard, ShieldCheck, Zap } from "lucide-react";

export const metadata = { title: "Financing · APEX" };

const plans = [
  {
    name: "Klarna",
    tag: "Interest-free · 4 payments",
    apr: "0% APR",
    details: [
      "Pay in 4 installments",
      "No hard credit check",
      "Instant approval",
    ],
  },
  {
    name: "Affirm",
    tag: "6-24 months",
    apr: "As low as 0%",
    details: [
      "Split into monthly payments",
      "Rates from 0-36% APR",
      "See rate before checkout",
    ],
    featured: true,
  },
  {
    name: "APEX Card",
    tag: "6-mo promo · $500+",
    apr: "0% APR",
    details: [
      "Exclusive member pricing",
      "Free upgraded shipping",
      "Priority support",
    ],
  },
];

export default function FinancingPage() {
  return (
    <>
      <PageHero
        kicker="Own it your way"
        title={
          <>
            Split it, spread it,{" "}
            <span className="italic font-light text-white/60">start today.</span>
          </>
        }
        description="Multiple financing paths, instant decisions, and zero-interest options on qualifying kits."
        image="https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="pb-24">
        <div className="container-x">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`relative card p-8 ${
                  p.featured
                    ? "border-white/30 bg-gradient-to-b from-white/[0.08] to-transparent"
                    : ""
                }`}
              >
                {p.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.22em] bg-white text-black px-3 py-1 rounded-full font-medium">
                    Most popular
                  </div>
                )}
                <div className="text-[11px] uppercase tracking-[0.22em] text-white/50">
                  {p.tag}
                </div>
                <h3 className="mt-3 font-display text-3xl font-medium">
                  {p.name}
                </h3>
                <div className="mt-6 font-display text-4xl font-semibold">
                  {p.apr}
                </div>
                <ul className="mt-8 space-y-3">
                  {p.details.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-3 text-sm text-white/80"
                    >
                      <Check
                        size={15}
                        className="mt-0.5 text-accent-electric shrink-0"
                      />
                      {d}
                    </li>
                  ))}
                </ul>
                <button
                  className={
                    p.featured
                      ? "btn-primary w-full justify-center mt-10 group"
                      : "btn-ghost w-full justify-center mt-10"
                  }
                >
                  Get pre-qualified
                  <ArrowRight size={15} />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: Zap,
                title: "Approved in seconds",
                body: "Soft-credit inquiries never affect your credit score.",
              },
              {
                icon: ShieldCheck,
                title: "No hidden fees",
                body: "What you see is what you pay. Ever.",
              },
              {
                icon: CreditCard,
                title: "Combine with financing",
                body: "Stack promo pricing with financing offers on qualifying carts.",
              },
            ].map((f, i) => (
              <div key={i} className="glass rounded-3xl p-6 flex gap-4">
                <span className="h-10 w-10 shrink-0 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
                  <f.icon size={16} />
                </span>
                <div>
                  <div className="font-medium">{f.title}</div>
                  <div className="text-sm text-white/60 mt-1">{f.body}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <Link href="/vehicle-finder" className="btn-primary">
              Start your build
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
