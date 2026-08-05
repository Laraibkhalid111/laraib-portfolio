"use client";

import { skillGroups } from "@/data/skills";
import { Reveal } from "@/components/motion/reveal";
import { motion } from "framer-motion";

export function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">Skills</p>
        <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
          A stack shaped by shipping.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, index) => (
          <Reveal key={group.id} delay={index * 0.05}>
            <div className="glass h-full rounded-3xl p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {group.label}
              </p>
              <ul className="mt-5 space-y-2">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <motion.span
                      whileHover={{ x: 4 }}
                      className="inline-flex rounded-lg px-2 py-1 text-sm text-foreground/90"
                    >
                      {skill}
                    </motion.span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
