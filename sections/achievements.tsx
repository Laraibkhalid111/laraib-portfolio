import { achievements } from "@/data/experience";
import { Reveal } from "@/components/motion/reveal";

/** Wins and outcomes — does not repeat Journey role titles. */
export function AchievementsSection() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">Achievements</p>
        <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
          Beyond the curriculum.
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Events, impact numbers, and recognition — separate from the roles in Journey.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {achievements.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <div className="glass rounded-3xl p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                0{i + 1}
              </p>
              <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
