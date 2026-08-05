import { experience, achievements, certificates } from "@/data/experience";
import { Reveal } from "@/components/motion/reveal";

export function PathSection() {
  return (
    <section id="path" className="section-pad">
      <div className="container-narrow">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">Path</p>
          <h2 className="mt-5 max-w-2xl font-display text-4xl tracking-tight md:text-5xl">
            Leadership, community, and proof of initiative.
          </h2>
        </Reveal>

        <div className="mt-16 space-y-0 border-t border-border">
          {experience.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.05}>
              <article className="grid gap-4 border-b border-border py-10 md:grid-cols-[0.35fr_0.65fr] md:gap-10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {item.type}
                    {item.current ? " · current" : ""}
                  </p>
                  <h3 className="mt-3 font-display text-2xl tracking-tight">{item.role}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.org}</p>
                </div>
                <div>
                  <p className="text-[15px] leading-7 text-muted-foreground">{item.summary}</p>
                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm leading-6 text-foreground/85">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Achievements
            </p>
            <ul className="mt-6 space-y-5">
              {achievements.map((a) => (
                <li key={a.title}>
                  <p className="font-medium">{a.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{a.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Certificates
            </p>
            <ul className="mt-6 space-y-5">
              {certificates.map((c) => (
                <li key={c.id}>
                  <p className="font-medium">{c.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {c.issuer} · {c.issued}
                    {"note" in c && c.note ? ` · ${c.note}` : ""}
                  </p>
                  {"url" in c && c.url ? (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block text-sm text-accent link-underline"
                    >
                      View credential
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
