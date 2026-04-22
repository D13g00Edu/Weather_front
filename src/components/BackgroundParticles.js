"use client";

import { useState, useEffect } from "react";

const PARTICLE_COUNT = 18;

function generateParticles(type) {
  return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: type === "warm" ? `${Math.random() * 40 + 15}px` : undefined,
    duration: `${Math.random() * 6 + 5}s`,
    delay: `${Math.random() * 8}s`,
  }));
}

export default function BackgroundParticles({ theme }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (theme === "warm" || theme === "cold") {
      setParticles(generateParticles(theme));
    } else {
      setParticles([]);
    }
  }, [theme]);

  if (theme === "default") return null;

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((p) =>
        theme === "warm" ? (
          <span
            key={p.id}
            className="particle-warm"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ) : (
          <span
            key={p.id}
            className="particle-cold"
            style={{
              left: p.left,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          >
            ❄
          </span>
        )
      )}
    </div>
  );
}
