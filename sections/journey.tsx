"use client";

import { useState } from "react";
import { experience } from "@/data/experience";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function JourneySection() {
  const [active, setActive] = useState(0);
  const item = experience[active];

  return (
    <section id="journey" className="mx-auto max-w-3xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-accent">
          <span className="mr-2">02.</span>
          Experience
        </p>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
          Where I&apos;ve contributed
        </h2>
      </Reveal>

      <Reveal delay={0.08} className="mt-10 flex flex-col gap-8 sm:flex-row">
        <div
          role="tablist"
          aria-label="Roles"
          className="flex shrink-0 gap-1 overflow-x-auto sm:w-48 sm:flex-col sm:overflow-visible"
        >
          {experience.map((role, index) => (
            <button
              key={role.id}
              type="button"
              role="tab"
              aria-selected={active === index}
              onClick={() => setActive(index)}
              className={cn(
                "whitespace-nowrap border-b-2 px-3 py-2 text-left font-mono text-xs transition sm:border-b-0 sm:border-l-2",
                active === index
                  ? "border-accent text-accent"
                  : "border-transparent text-muted-foreground hover:text-foreground sm:hover:border-border"
              )}
            >
              {role.org.split("—")[0].trim().slice(0, 22)}
            </button>
          ))}
        </div>

        <article className="min-w-0 flex-1">
          <h3 className="text-lg font-medium tracking-tight">
            {item.role}{" "}
            <span className="text-accent">@ {item.org.split("—")[0].trim()}</span>
          </h3>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {item.current ? "Current" : "Past"} · {item.type}
          </p>
          <ul className="mt-5 space-y-3">
            {item.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                <span className="mt-1.5 text-accent">▹</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
    </section>
  );
}
