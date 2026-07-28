import { Reveal } from "@/components/Reveal";
import { successStats } from "@/data/site";

export function Partners() {
  return (
    <section id="partners" className="db-section db-partners">
      <div className="db-partners-bg" />
      <div className="db-container db-partners-inner">
        <Reveal>
          <p className="db-kicker">Client Success</p>
          <h2>Partnering for success.</h2>
          <p>
            We align strategy, capital discipline, operations, and technology so leadership teams can scale with
            confidence across the region.
          </p>
        </Reveal>
        <div className="db-success-grid">
          {successStats.map((stat, index) => (
            <Reveal className="db-success-card" delay={index * 0.08} key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
