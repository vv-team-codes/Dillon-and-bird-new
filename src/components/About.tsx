import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/Reveal";
import Image from "next/image";

export function About() {
  return (
    <section id="who" className="db-section db-who">
      <div className="db-container">
        <div className="db-section-intro">
          <Reveal>
            <p className="db-kicker">Who We Are</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="db-intro-copy">
              A UAE-based strategy partner engineering enduring value for the region&apos;s boldest businesses.
            </p>
          </Reveal>
        </div>
        <div className="db-who-grid">
          <Reveal className="db-who-card">
            <h2>Architects of progress for GCC businesses.</h2>
            <p>
              From agile startups to legacy family enterprises, we deliver enduring value and sustainable growth through
              strategic foresight and operational excellence.
            </p>
            <MagneticButton href="#expertise">Our Story</MagneticButton>
          </Reveal>
          <Reveal className="db-who-image" delay={0.12}>
            <Image src="/dillonbird/images/who-we-are.jpg" alt="Dubai skyline" fill sizes="(max-width: 900px) 100vw, 48vw" />
            <div>
              <strong>Dubai rooted</strong>
              <strong>GCC focused</strong>
            </div>
          </Reveal>
        </div>
        <div className="db-stat-row">
          <Reveal className="db-stat" delay={0.02}>
            <strong>13+</strong>
            <span>Specialized growth services</span>
          </Reveal>
          <Reveal className="db-stat" delay={0.1}>
            <strong>UAE</strong>
            <span>Strategic advisory hub</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
