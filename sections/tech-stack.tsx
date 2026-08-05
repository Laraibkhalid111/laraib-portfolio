import { techStackShowcase } from "@/data/skills";
import { Reveal } from "@/components/motion/reveal";

export function TechStackSection() {
  return (
    <section id="tech-stack" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">Tech stack</p>
        <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
          Tools I use to ship.
        </h2>
      </Reveal>
      <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-3">
        {techStackShowcase.map((tech) => (
          <span
            key={tech}
            className="glass rounded-full px-4 py-2 text-sm text-muted-foreground transition hover:text-foreground"
          >
            {tech}
          </span>
        ))}
      </Reveal>
    </section>
  );
}
