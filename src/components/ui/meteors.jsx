import React, { useMemo, useEffect, useRef, useState } from "react";

// Warm Bokeh Particles background
// Exports a named `Meteors` function (kept name for compatibility)
export function Meteors({ number = 24 }) {
  const colors = ["#FFB869", "#FF9A3E", "#FF7A00", "rgba(255,160,80,0.4)"];

  const particles = useMemo(() => {
    return Array.from({ length: number }).map(() => {
      const left = Math.random() * 120 - 10; // -10% .. 110%
      const top = Math.random() * 120 - 10; // -10% .. 110%
      const size = 14 + Math.random() * 36; // 14px - 50px
      let opacity = 0.08 + Math.random() * (0.22 - 0.08); // 0.08 - 0.22
      const blur = 6 + Math.random() * 12; // 6px - 18px
      const duration = 50 + Math.random() * 30; // 50s - 80s (slow = premium)
      const delay = -(Math.random() * 10); // negative stagger between -10s..0s
      const color = colors[Math.floor(Math.random() * colors.length)];

      // small horizontal drift target (±2vw..±5vw)
      const drift = (2 + Math.random() * 3) * (Math.random() < 0.5 ? -1 : 1); // -5..-2 or 2..5
      const tx = drift + "vw";
      // upward float: -40vh .. -80vh
      const ty = -(40 + Math.random() * 40) + "vh";
      // reduce opacity of largest bokeh slightly for a softer look
      if (size >= 42) opacity = Math.max(0, opacity * 0.9);

      return { left, top, size, opacity, blur, duration, delay, color, tx, ty };
    });
  }, [number]);

  // Parallax: small movement based on scroll (0..5vh)
  const rootRef = useRef(null);
  useEffect(() => {
    let rafId = null;
    function onScroll() {
      if (!rootRef.current) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, window.scrollY / maxScroll);
      // map ratio to a subtle 3..5vh parallax range
      const vh = (3 + ratio * 2).toFixed(3); // 3..5 (vh)
      // set CSS variable on container
      rootRef.current.style.setProperty("--parallax", `${vh}vh`);
    }

    function handler() {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(onScroll);
    }

    // init
    onScroll();
    window.addEventListener("scroll", handler, { passive: true });
    return () => {
      window.removeEventListener("scroll", handler);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden
      ref={rootRef}
      className="meteors-root"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
        transform: "translateY(calc(var(--parallax, 0) * -1))",
      }}
    >
      {/* Top vignette: very mild dark gradient to match bottom fade */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 120,
          pointerEvents: "none",
          background: "linear-gradient(to bottom, rgba(0,0,0,0.22), transparent)",
          zIndex: 1,
        }}
      />
      {particles.map((p, i) => (
        <div
          key={i}
          className="bokeh"
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: "50%",
            background: p.color,
            opacity: p.opacity,
            filter: `blur(${p.blur}px)`,
            transform: `translate3d(0,0,0)`,
            animation: `float ${p.duration}s linear ${p.delay}s infinite`,
            // pass per-particle targets to CSS via custom properties
            "--tx": p.tx,
            "--ty": p.ty,
            willChange: "transform, opacity",
          }}
        />
      ))}

      <style>{`
        @keyframes float {
          0%   { transform: translateY(0) translateX(0); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(var(--ty, -50vh)) translateX(var(--tx, 10vw)); opacity: 0; }
        }

        .bokeh {
          mix-blend-mode: screen;
        }
      `}</style>
    </div>
  );
}

export default Meteors;
