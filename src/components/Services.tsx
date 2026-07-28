"use client";

import { services } from "@/data/site";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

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
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    if (!section || !rail) return;

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(0, rail.scrollWidth - window.innerWidth + window.innerWidth * 0.12);

      gsap.from(".db-service-heading", {
        y: 55,
        opacity: 0,
        filter: "blur(8px)",
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 70%" }
      });

      gsap.to(rail, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance() + window.innerHeight * 1.8}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      gsap.from(".db-service-card", {
        opacity: 0,
        y: 58,
        scale: 0.96,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 58%" }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="expertise" ref={sectionRef} className="db-section db-expertise">
      <div className="db-container db-service-head">
        <p className="db-kicker">Our Expertise</p>
        <h2 className="db-service-heading">
          Built to move you <span>forward.</span>
        </h2>
      </div>
      <div className="db-service-window">
        <div ref={railRef} className="db-service-rail">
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
