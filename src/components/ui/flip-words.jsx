"use client";
import React from "react";

export function FlipWords({ words = [], duration = 2500, verticalOffsetPx = 0 }) {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (words.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, duration);
    return () => clearInterval(id);
  }, [words, duration]);

  return (
    <span
      className="relative inline-block overflow-hidden align-baseline"
      style={{
        // IMPORTANT: Do NOT force 1em.
        // Let it inherit full metrics from parent:
        height: "1lh",
        lineHeight: "inherit",
      }}
    >
      <span
        className="transition-transform duration-500 ease-out"
        style={{
          display: "block",
          // apply a small optional pixel offset to fine-tune baseline alignment
          transform: `translateY(calc(-${index}lh + ${verticalOffsetPx}px))`, // 'lh' = line-height unit
        }}
      >
        {words.map((word, i) => (
          <span
            key={i}
            className="block text-orange-500 font-semibold"
            style={{
              height: "1lh",
              lineHeight: "inherit",
            }}
          >
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}
