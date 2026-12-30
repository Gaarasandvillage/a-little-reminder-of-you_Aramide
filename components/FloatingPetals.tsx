"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface FloatingPetalsProps {
  count?: number;
  active?: boolean;
}

export default function FloatingPetals({ count = 12, active = true }: FloatingPetalsProps) {
  const petals = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${8 + (i * 7.5) % 84}%`,
      delay: i * 0.45,
      duration: 9 + (i % 5) * 1.4,
      size: 6 + (i % 4) * 2,
      rotate: (i % 2 === 0 ? 1 : -1) * (20 + (i % 3) * 15),
    }));
  }, [count]);

  if (!active) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-butter/40"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 1.35,
            top: "-10%",
          }}
          initial={{ y: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: "110vh",
            opacity: [0, 0.55, 0.4, 0],
            rotate: p.rotate,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
