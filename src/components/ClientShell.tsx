"use client";

import { useLenis } from "@/hooks/useLenis";
import { useEffect, useState, type ReactNode } from "react";

export function ClientShell({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  useLenis();

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 1250);
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      document.documentElement.style.setProperty("--scroll-progress", String(progress));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <a className="db-skip-link" href="#main-content">
        Skip to content
      </a>
      <div className={`db-loader ${loading ? "is-loading" : "is-hidden"}`}>
        <div className="db-loader-mark">
          <img
            src="/dillonbird/images/logo-transparent.png"
            alt="Dillon & Bird"
            className="db-loader-img"
            width={56}
            height={56}
          />
        </div>
      </div>
      <div className="db-progress-top" aria-hidden="true" />
      <div className="db-side-rail" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
      {children}
    </>
  );
}
