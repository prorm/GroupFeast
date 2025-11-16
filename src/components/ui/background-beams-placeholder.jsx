import React from "react";

export function BackgroundBeamsWithCollision({ children }) {
  const beams = [
    { left: "5%", delay: 0, duration: 6, width: 10, hue: 260 },
    { left: "18%", delay: 0.8, duration: 7, width: 12, hue: 290 },
    { left: "34%", delay: 0.3, duration: 5.5, width: 8, hue: 220 },
    { left: "56%", delay: 1.1, duration: 6.5, width: 14, hue: 300 },
    { left: "74%", delay: 0.5, duration: 6.2, width: 9, hue: 280 },
    { left: "88%", delay: 1.4, duration: 7.2, width: 11, hue: 240 },
  ];

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* darker subtle backdrop to make beams visible */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/90 to-white/85" />

      {/* soft radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(1000px_600px_at_50%_30%,rgba(245,245,255,0.6),transparent_40%)] opacity-80" />

      {/* animated beams */}
      <div className="absolute inset-0">
        {beams.map((b, i) => (
          <div
            key={i}
            aria-hidden
            className="absolute top-[-40%] h-[200%] rounded-full blur-2xl transform-gpu"
            style={{
              left: b.left,
              width: `${b.width}px`,
              background: `linear-gradient(180deg, hsla(${b.hue},100%,70%,0.85), hsla(${b.hue},80%,60%,0.55), transparent 60%)`,
              opacity: 0.55,
              animation: `beam-fall ${b.duration}s linear ${b.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">{children}</div>

      <style>{`
        @keyframes beam-fall {
          0% { transform: translateY(-10%) rotate(-10deg) scaleY(0.9); opacity: 0.0; }
          6% { opacity: 0.6; }
          40% { transform: translateY(30%) rotate(-8deg) scaleY(1.0); opacity: 0.55; }
          70% { transform: translateY(70%) rotate(-6deg) scaleY(1.02); opacity: 0.35; }
          100% { transform: translateY(130%) rotate(-4deg) scaleY(1.05); opacity: 0.0; }
        }

        @keyframes subtle-pan { 0% { transform: translateX(-6%); } 50% { transform: translateX(6%); } 100% { transform: translateX(-6%); } }
        .subtle-pan { animation: subtle-pan 18s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

export default BackgroundBeamsWithCollision;
