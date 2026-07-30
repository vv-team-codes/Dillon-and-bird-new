"use client";

import { Logo } from "@/components/Logo";
import { services } from "@/data/site";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";

export function Footer() {
  const footerServices = services.slice(0, 6);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="db-footer">
      <div className="db-container db-footer-grid">
        <div className="db-footer-about">
          <p className="db-footer-kicker">Dillon &amp; Bird</p>
          <Logo footer />
          <p>
            A UAE-based strategy consulting firm advising founders and enterprises on business strategy, market entry,
            structuring, and scalable growth across the GCC.
          </p>
          <div className="db-socials" aria-label="Social links">
            <Link href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              in
            </Link>
            <Link href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
              ▶
            </Link>
            <Link href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              ◎
            </Link>
          </div>
        </div>
        <div>
          <p className="db-footer-kicker">Our Services</p>
          <ul className="db-footer-links">
            {footerServices.map((service) => (
              <li key={service.title}>
                <Link href="#expertise">{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="db-footer-kicker">Company</p>
          <ul className="db-footer-links">
            <li>
              <Link href="#who">About Us</Link>
            </li>
            <li>
              <Link href="#relationships">Careers</Link>
            </li>
            <li>
              <Link href="#partners">Client Success</Link>
            </li>
            <li>
              <Link href="#cta">Contact</Link>
            </li>
          </ul>
        </div>
        <div className="db-newsletter">
          <p className="db-footer-kicker">Stay Updated</p>
          <p>Growth insights from across the GCC, straight to your inbox.</p>
          <form onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (submitted) setSubmitted(false);
              }}
            />
            <button type="submit" aria-label="Subscribe">
              <ArrowRight size={16} />
            </button>
          </form>
          {submitted ? <p className="db-subscribe-status">Thanks — we’ll be in touch soon.</p> : null}
          <address>
            Meydan, Grandstand Building, 6th Floor, Al Meydan Road, Nad Al Sheba 1, Dubai, UAE
            <br />
            <br />
            15th Floor, Burjuman Towers, Burjuman, Dubai, United Arab Emirates
          </address>
          <Link href="tel:+971585570593">+971 585 570 593</Link>
        </div>
      </div>
      <div className="db-container db-footer-bottom">
        <p>© 2026. Dillon and Bird Consulting Partners. All rights reserved.</p>
        <div>
          <Link href="mailto:hello@dillonbird.com">Privacy Policy</Link>
          <Link href="mailto:hello@dillonbird.com">Terms &amp; Conditions</Link>
          <Link href="mailto:hello@dillonbird.com">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
}
