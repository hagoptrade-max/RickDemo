import { ShieldCheck, Truck, Wrench, Award, HandshakeIcon, Users } from "lucide-react";

const items = [
  { icon: "★", label: "Made in USA" },
  { icon: <ShieldCheck size={18} />, label: "5-Year Warranty" },
  { icon: <Truck size={18} />, label: "Free US Shipping" },
  { icon: <Users size={18} />, label: "Veteran Owned" },
  { icon: <Award size={18} />, label: "Family Owned Since 1987" },
  { icon: <Wrench size={18} />, label: "Free Mounting" },
];

export function TrustStrip() {
  return (
    <section className="bg-coal-950 text-bone-100 border-y-2 border-barn">
      <div className="container-x py-6">
        <div className="marquee">
          <div className="marquee-track gap-12 px-6">
            {[...items, ...items].map((it, i) => (
              <div
                key={i}
                className="flex items-center gap-3 shrink-0 text-sm md:text-base font-bold uppercase tracking-widest text-bone-100 whitespace-nowrap"
              >
                <span className="h-8 w-8 flex items-center justify-center bg-barn text-bone-50 rounded-sm text-base">
                  {it.icon}
                </span>
                {it.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
