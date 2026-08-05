import { siteConfig } from "@/constants/site";
import { education } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { Reveal } from "@/components/motion/reveal";

export function AboutSection() {
  return (
    <section id="about" className="section-pad">
      <div className="container-narrow">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">About</p>
          <h2 className="mt-5 max-w-3xl font-display text-4xl tracking-tight md:text-5xl">
            Engineering with product taste — and a bias for shipping.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
          <Reveal delay={0.08} className="space-y-5 text-[17px] leading-8 text-muted-foreground">
            <p>
              I&apos;m {siteConfig.name}, a Software Engineering student at {education.school}. I
              build fullstack AI applications end-to-end — from interaction design to data models
              and deployment.
            </p>
            <p>
              My work spans learning platforms, mental wellness tools, desktop systems that teach
              Git visually, and secure commerce APIs. I care about architecture you can explain and
              interfaces people want to return to.
            </p>
            <p>
              Outside the editor, I grow inclusive developer communities through GDG on Campus and
              Women Techmakers — roles and outcomes live under Path.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="rounded-2xl border border-border bg-card/60 p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Education
              </p>
              <h3 className="mt-4 font-display text-2xl tracking-tight">{education.degree}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{education.school}</p>
              <p className="mt-1 text-sm text-muted-foreground">{education.location}</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Toolkit
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.slice(0, 4).map((group) => (
              <div key={group.id}>
                <p className="text-sm font-medium">{group.label}</p>
                <ul className="mt-3 space-y-1.5">
                  {group.skills.map((skill) => (
                    <li key={skill} className="text-sm text-muted-foreground">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
