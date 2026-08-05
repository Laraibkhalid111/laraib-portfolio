"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function InteractiveBackground() {
  const [pos, setPos] = useState({ x: 50, y: 30 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 gradient-signal" />
      <motion.div
        className="absolute h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          left: `${pos.x}%`,
          top: `${pos.y}%`,
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--accent) 18%, transparent), transparent 70%)",
        }}
        transition={{ type: "spring", stiffness: 40, damping: 25 }}
      />
      <div className="noise absolute inset-0" />
    </div>
  );
}
