"use client";

import { MagneticButton } from "@/components/MagneticButton";
import { motion, useScroll, useTransform } from "framer-motion";

export function Hero() {
  const { scrollY } = useScroll();
  const mediaY = useTransform(scrollY, [0, 900], [0, 110]);
  const copyY = useTransform(scrollY, [0, 900], [0, -58]);

  return (
    <section id="top" className="db-hero">
      <motion.video
        className="db-hero-video"
        poster="/dillonbird/images/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        style={{ y: mediaY, scale: 1.04 }}
      >
        <source src="/dillonbird/videos/hero.mp4" type="video/mp4" />
      </motion.video>
      <div className="db-hero-shade" />
      <motion.div className="db-container db-hero-copy" style={{ y: copyY }}>
        <motion.p
          className="db-kicker db-glass-kicker"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.75 }}
        >
          <span /> Strategy Consulting &middot; UAE &middot; GCC
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 44, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 1.42, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="db-hero-word">Driving</span>
          <span className="db-hero-word">Unprecedented</span>
          <br />
          <span className="db-hero-word db-growth-word">Growth</span>
          <span className="db-hero-word">Across</span>
          <span className="db-hero-word">the</span>
          <span className="db-hero-word">GCC.</span>
        </motion.h1>
        <motion.p
          className="db-hero-lede"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.85 }}
        >
          A dedicated strategic partner blending <strong>finance, tech &amp; marketing</strong> to unlock sustainable,
          future-forward growth.
        </motion.p>
        <motion.div
          className="db-hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.78, duration: 0.7 }}
        >
          <MagneticButton href="#cta" variant="light">
            Let&apos;s Grow
          </MagneticButton>
          <MagneticButton href="#who" variant="ghost">
            Our Story
          </MagneticButton>
        </motion.div>
        <motion.div
          className="db-trusted"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.95, duration: 0.7 }}
        >
          <span>Trusted by founders at</span>
          <strong>Kitopi</strong>
          <strong>Sarwa</strong>
          <strong>Careem</strong>
        </motion.div>
      </motion.div>
    </section>
  );
}
