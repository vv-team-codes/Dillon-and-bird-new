import { services } from "@/data/site";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Handshake,
  LineChart,
  ShieldCheck,
  Sparkles,
  type LucideIcon
} from "lucide-react";
import Image from "next/image";

const serviceIcons: Record<string, LucideIcon> = {
  arrow: ArrowUpRight,
  badge: BadgeCheck,
  building: Building2,
  chart: LineChart,
  handshake: Handshake,
  shield: ShieldCheck,
  sparkles: Sparkles
};

export function Services() {
  return (
    <section id="expertise" className="db-section db-expertise">
      <div className="db-service-window">
        <div className="db-service-rail">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon] ?? Building2;
            return (
              <article className="db-service-card" key={service.title}>
                <Image src={service.image} alt={service.title} fill sizes="448px" />
                <div className="db-service-overlay" />
                <Icon className="db-service-icon" size={26} />
                <div className="db-service-copy">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
