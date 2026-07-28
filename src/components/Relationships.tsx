import { Reveal } from "@/components/Reveal";
import { relationshipCards } from "@/data/site";
import Image from "next/image";

export function Relationships() {
  return (
    <section id="relationships" className="db-section db-relationships">
      <div className="db-container db-relationships-grid">
        <Reveal className="db-relationships-copy">
          <p className="db-kicker">Relationships</p>
          <h2>Building lasting relationships.</h2>
          <p>
            Dillon &amp; Bird works as a close strategic partner: grounded, hands-on, and focused on meaningful business
            outcomes beyond a single engagement.
          </p>
        </Reveal>
        <div className="db-relationships-media">
          <Image src="/dillonbird/images/relationships.jpg" alt="Consulting relationship" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
        <div className="db-relationship-cards">
          {relationshipCards.map((card, index) => (
            <Reveal className="db-relationship-card" delay={index * 0.1} key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
