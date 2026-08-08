import { PageHero } from "@/components/page-hero";
import { Mail, Phone, MapPin, MessageCircle, ArrowRight, Clock } from "lucide-react";

export const metadata = { title: "Contact · Lone Star Wheel & Tire Co." };

const channels = [
  {
    icon: Phone,
    label: "Call the Yard",
    value: "(972) 555-0187",
    note: "Mon–Sat · 7a–7p CT",
    href: "tel:9725550187",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "howdy@lonestar.example.com",
    note: "Replies within 4 hours",
    href: "mailto:howdy@lonestar.example.com",
  },
  {
    icon: MessageCircle,
    label: "Text Us",
    value: "(972) 555-0187",
    note: "Real techs · No bots",
    href: "sms:9725550187",
  },
  {
    icon: MapPin,
    label: "Visit the Shop",
    value: "4218 Alliance Blvd, Fort Worth, TX",
    note: "Free coffee. Cold Dr Pepper.",
    href: "#",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Talk to a Pro"
        title={
          <>
            No bots. No scripts.<br />
            <span className="text-amber-light">Just Texans.</span>
          </>
        }
        description="Sizing, fitment, financing, fleet quotes — call us. Someone with grease under their fingernails picks up."
        image="https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=2400&q=80"
        breadcrumb={[{ label: "Contact" }]}
      />

      <section className="py-16 md:py-20 paper-texture">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form */}
          <div className="lg:col-span-7 card-rugged p-8 md:p-10">
            <div className="text-[11px] uppercase tracking-widest font-bold text-barn">
              Send us a note
            </div>
            <h2 className="mt-2 h-display text-3xl md:text-4xl">
              Tell us about your truck.
            </h2>
            <p className="mt-3 text-coal-600">
              We'll get back to you within 4 business hours — usually faster.
            </p>

            <form className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="First Name" />
              <Field label="Last Name" />
              <Field label="Email" type="email" />
              <Field label="Phone" type="tel" />
              <Field
                label="Your Truck"
                placeholder="2019 F-350 Super Duty Dually"
                className="md:col-span-2"
              />
              <div className="md:col-span-2 flex flex-col rounded-md px-4 py-3 border-2 border-coal-900 bg-bone-50 focus-within:border-barn transition-colors">
                <span className="text-[10px] uppercase tracking-widest text-barn font-bold">
                  What can we help with?
                </span>
                <textarea
                  rows={5}
                  className="appearance-none bg-transparent text-coal-950 outline-none pt-1 text-sm resize-none font-medium"
                  placeholder="Fitment question, fleet quote, financing..."
                />
              </div>
              <button
                type="button"
                className="btn-primary md:col-span-2 justify-center group"
              >
                Send it Our Way
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>
            </form>
          </div>

          {/* Channels */}
          <div className="lg:col-span-5 space-y-4">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="card-rugged card-rugged-hover p-6 flex items-start gap-5 block"
              >
                <span className="h-12 w-12 shrink-0 bg-coal-950 text-amber-light border-2 border-coal-950 rounded-sm flex items-center justify-center">
                  <c.icon size={18} className="stroke-[2.5]" />
                </span>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-barn font-bold">
                    {c.label}
                  </div>
                  <div className="text-lg font-bold mt-1 text-coal-950">
                    {c.value}
                  </div>
                  <div className="text-xs text-coal-600 mt-1">{c.note}</div>
                </div>
              </a>
            ))}
            <div className="card-rugged p-6 bg-coal-950 text-bone-100 border-coal-950">
              <div className="text-[10px] uppercase tracking-widest text-amber-light font-bold flex items-center gap-2">
                <Clock size={12} /> Shop Hours
              </div>
              <ul className="mt-3 space-y-1 text-sm">
                <li className="flex justify-between">
                  <span>Mon–Fri</span>
                  <span className="font-bold">7:00a – 7:00p CT</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-bold">8:00a – 5:00p CT</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-bold text-bone-300">Closed · Church Day</span>
                </li>
              </ul>
            </div>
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
      className={`flex flex-col rounded-md px-4 py-3 border-2 border-coal-900 bg-bone-50 focus-within:border-barn transition-colors ${
        className ?? ""
      }`}
    >
      <span className="text-[10px] uppercase tracking-widest font-bold text-barn">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className="appearance-none bg-transparent text-coal-950 outline-none pt-1 text-sm font-medium"
      />
    </label>
  );
}
