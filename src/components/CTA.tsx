import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/Reveal";

export function CTA() {
  return (
    <section id="cta" className="db-section db-cta">
      <div className="db-cta-bg" />
      <div className="db-container db-cta-inner">
        <Reveal>
          <p className="db-kicker">Let&apos;s Build Together</p>
          <h2>Let&apos;s shape the future of your business in the GCC.</h2>
          <p>
            Whether you&apos;re an emerging startup or an established enterprise, let&apos;s collaborate and drive
            impactful growth across the region.
          </p>
          <div className="db-cta-actions">
            <MagneticButton href="mailto:hello@dillonbird.com">Contact Us</MagneticButton>
            <MagneticButton href="tel:+971585570593" variant="ghost">
              +971 585 570 593
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
