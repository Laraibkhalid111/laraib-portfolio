"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Soft interactive light field — purpose: depth without particles/noise clutter */
export function AmbientField() {
  const reduce = useReducedMotion();
  const [pos, setPos] = useState({ x: 30, y: 20 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      setPos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduce]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <motion.div
        className="absolute h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          left: `${pos.x}%`,
          top: `${pos.y}%`,
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--accent) 16%, transparent), transparent 68%)",
        }}
        transition={{ type: "spring", stiffness: 35, damping: 28, mass: 0.8 }}
      />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 15% 0%, color-mix(in oklab, var(--accent) 10%, transparent), transparent 55%)",
        }}
      />
    </div>
  );
}
