import React from 'react';

// BackgroundBeamsWithCollision: single clean implementation exported as both
// a named and default export to support different import styles.
export function BackgroundBeamsWithCollision({ children, className = '' }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Decorative static gradient layers */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-30"
        style={{
          background:
            'radial-gradient(circle at 10% 20%, rgba(255,140,0,0.06), transparent 8%), radial-gradient(circle at 90% 80%, rgba(99,102,241,0.04), transparent 10%)',
        }}
      />

      {/* Subtle animated strip for motion (lightweight) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(255,165,0,0.02) 0px, rgba(255,165,0,0.02) 1px, transparent 1px, transparent 48px)',
          backgroundSize: '240px 100%',
          animation: 'bg-pan 14s linear infinite',
        }}
      />

      <style>{`@keyframes bg-pan { from { background-position: 0 0; } to { background-position: -240px 0; } }`}</style>

      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default BackgroundBeamsWithCollision;
