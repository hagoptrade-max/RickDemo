import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Check, ArrowRight, CreditCard, ShieldCheck, Zap } from "lucide-react";

export const metadata = { title: "Financing · Lone Star Wheel & Tire Co." };

const plans = [
  {
    name: "Klarna",
    tag: "Pay in 4 · Interest-free",
    apr: "0% APR",
    details: [
      "4 equal payments · No interest",
      "No hard credit check",
      "Instant approval",
    ],
  },
  {
    name: "Affirm",
    tag: "6–24 monthly payments",
    apr: "As low as 0%",
    details: [
      "Split larger purchases over months",
      "Rates from 0–36% APR",
      "See your rate before checkout",
    ],
    featured: true,
  },
  {
    name: "Snap Finance",
    tag: "Lease-to-Own · Bad Credit OK",
    apr: "No Credit? OK.",
    details: [
      "Approvals up to $5,000",
      "No credit history required",
      "100-day early buyout option",
    ],
  },
];

export default function FinancingPage() {
  return (
    <>
      <PageHero
        kicker="No Credit? No Problem."
        title={
          <>
            Take it home today.<br />
            <span className="text-amber-light">Pay for it your way.</span>
          </>
        }
        description="Five financing partners. Instant approvals. Zero-interest options on qualifying carts. Bad credit? No credit? We've got a lease-to-own path for you."
        image="https://images.unsplash.com/photo-1611462985358-60d3498e0364?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "Financing" }]}
      />

      <section className="py-16 md:py-20 paper-texture">
        <div className="container-x">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`relative card-rugged p-8 ${
                  p.featured
                    ? "border-barn bg-bone-50 shadow-[0_6px_0_0_rgba(161,40,40,0.9)]"
                    : ""
                }`}
              >
                {p.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 badge bg-barn text-bone-50 border-2 border-coal-950">
                    ★ Most Popular
                  </div>
                )}
                <div className="text-[10px] uppercase tracking-widest text-barn font-bold">
                  {p.tag}
                </div>
                <h3 className="mt-3 h-display text-3xl text-coal-950">
                  {p.name}
                </h3>
                <div className="mt-6 h-display text-4xl text-coal-950">
                  {p.apr}
                </div>
                <ul className="mt-8 space-y-3">
                  {p.details.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-3 text-sm text-coal-800"
                    >
                      <span className="h-5 w-5 shrink-0 bg-amber text-coal-950 rounded-sm flex items-center justify-center mt-0.5">
                        <Check size={12} className="stroke-[3]" />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
                <button
                  className={
                    p.featured
                      ? "btn-primary w-full justify-center mt-10 group"
                      : "btn-outline w-full justify-center mt-10 group"
                  }
                >
                  Get Pre-Qualified
                  <ArrowRight size={15} />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Zap,
                title: "Approved in seconds",
                body: "Soft-credit inquiries never affect your credit score.",
              },
              {
                icon: ShieldCheck,
                title: "No surprise fees",
                body: "What you see is what you pay. Ever.",
              },
              {
                icon: CreditCard,
                title: "Stack with sales",
                body: "Use financing on top of promo pricing on qualifying carts.",
              },
            ].map((f, i) => (
              <div key={i} className="card-rugged p-6 flex gap-4">
                <span className="h-11 w-11 shrink-0 bg-coal-950 text-amber-light rounded-sm border-2 border-coal-950 flex items-center justify-center">
                  <f.icon size={18} className="stroke-[2.5]" />
                </span>
                <div>
                  <div className="font-bold text-coal-950 text-lg">{f.title}</div>
                  <div className="text-sm text-coal-600 mt-1">{f.body}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <Link href="/vehicle-finder" className="btn-primary">
              Start Your Build
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
