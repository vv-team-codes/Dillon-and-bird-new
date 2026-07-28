"use client";

import { MagneticButton } from "@/components/MagneticButton";
import { Logo } from "@/components/Logo";
import { navItems } from "@/data/site";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`db-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="db-container db-nav-inner">
        <Logo />
        <nav className="db-nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="db-nav-actions">
          <Link className="db-phone" href="tel:+971585570593">
            +971 585 570 593
          </Link>
          <MagneticButton href="#cta">Let&apos;s Connect</MagneticButton>
        </div>
        <button className="db-menu" type="button" aria-label="Toggle menu" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <div className={`db-mobile-panel ${open ? "is-open" : ""}`}>
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </Link>
        ))}
        <Link href="tel:+971585570593" onClick={() => setOpen(false)}>
          +971 585 570 593
        </Link>
      </div>
    </header>
  );
}
