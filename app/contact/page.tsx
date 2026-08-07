import { PageHero } from "@/components/page-hero";
import { Mail, Phone, MapPin, MessageCircle, ArrowRight } from "lucide-react";

export const metadata = { title: "Contact · APEX" };

const channels = [
  {
    icon: Phone,
    label: "Call",
    value: "(818) 555-APEX",
    note: "Mon-Sat · 8a-8p PT",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@apex.example.com",
    note: "Replies within 4 hours",
  },
  {
    icon: MessageCircle,
    label: "Chat",
    value: "Live 24/7",
    note: "Real specialists · No bots",
  },
  {
    icon: MapPin,
    label: "Visit",
    value: "5820 Sepulveda Blvd, Van Nuys, CA",
    note: "Free Wi-Fi lounge",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Get in touch"
        title={
          <>
            Talk to a{" "}
            <span className="italic font-light text-white/60">specialist.</span>
          </>
        }
        description="Sizing, fitment, financing — anything at all. Our team lives and breathes this stuff."
        image="https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="pb-24">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <div className="lg:col-span-7 card p-8 md:p-10">
            <h2 className="font-display text-3xl md:text-4xl">Send a message</h2>
            <p className="mt-2 text-white/60 text-sm">
              Fill this out and a specialist will follow up within 4 business hours.
            </p>

            <form className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="First name" />
              <Field label="Last name" />
              <Field label="Email" type="email" />
              <Field label="Phone" type="tel" />
              <Field label="Vehicle" placeholder="2024 BMW M4" className="md:col-span-2" />
              <div className="md:col-span-2 flex flex-col rounded-2xl px-4 py-3 border border-white/10 bg-white/[0.03]">
                <span className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                  What can we help with?
                </span>
                <textarea
                  rows={5}
                  className="appearance-none bg-transparent text-white outline-none pt-1 text-sm resize-none"
                  placeholder="Tell us about your build..."
                />
              </div>
              <button
                type="button"
                className="btn-primary md:col-span-2 justify-center group"
              >
                Send Message
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>
            </form>
          </div>

          {/* Channels */}
          <div className="lg:col-span-5 space-y-3">
            {channels.map((c) => (
              <div
                key={c.label}
                className="glass rounded-3xl p-6 flex items-start gap-5"
              >
                <span className="h-11 w-11 shrink-0 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
                  <c.icon size={16} />
                </span>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/50">
                    {c.label}
                  </div>
                  <div className="text-lg font-medium mt-1">{c.value}</div>
                  <div className="text-xs text-white/50 mt-1">{c.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
  className,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label
      className={`flex flex-col rounded-2xl px-4 py-3 border border-white/10 bg-white/[0.03] focus-within:border-white/25 transition-colors ${
        className ?? ""
      }`}
    >
      <span className="text-[10px] uppercase tracking-[0.22em] text-white/40">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className="appearance-none bg-transparent text-white outline-none pt-1 text-sm"
      />
    </label>
  );
}
