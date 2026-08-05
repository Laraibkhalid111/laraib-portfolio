"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { getFeaturedProjects } from "@/data/projects";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function ProjectVisual({ project, flip }: { project: Project; flip?: boolean }) {
  return (
    <div
      className={cn(
        "relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-border",
        flip && "lg:order-2"
      )}
    >
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at ${flip ? "70%" : "25%"} 20%, ${project.accent}66, transparent 42%),
            radial-gradient(circle at ${flip ? "20%" : "80%"} 80%, ${project.accent}33, transparent 45%),
            linear-gradient(160deg, color-mix(in oklab, ${project.accent} 12%, #112240), #0a192f)
          `,
        }}
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,25,47,0.55),transparent_45%)]" />
      <div className="absolute bottom-6 left-6 right-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
          {project.categories.join(" · ")}
        </p>
        <p className="mt-2 font-display text-2xl text-white">{project.title}</p>
      </div>
    </div>
  );
}

function ProjectBlock({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;

  return (
    <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <ProjectVisual project={project} flip={flip} />
      <div className={cn(flip && "lg:order-1")}>
        <p className="font-mono text-xs text-accent">
          {String(index + 1).padStart(2, "0")} — {project.year}
        </p>
        <h3 className="mt-3 font-display text-3xl tracking-tight md:text-4xl">{project.title}</h3>
        <p className="mt-4 text-[15px] leading-7 text-muted-foreground">{project.description}</p>

        <div className="mt-6 space-y-4">
          <StoryLine label="Problem" text={project.problem} />
          <StoryLine label="Solution" text={project.solution} />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button asChild>
            <Link href={`/projects/${project.slug}`}>
              Case study <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted-foreground link-underline hover:text-foreground"
          >
            GitHub
          </a>
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-muted-foreground link-underline hover:text-foreground"
            >
              Live demo
            </a>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}

function StoryLine({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1.5 text-sm leading-6 text-foreground/85">{text}</p>
    </div>
  );
}

export function ProjectsSection() {
  const featured = getFeaturedProjects();

  return (
    <section id="work" className="section-pad">
      <div className="container-narrow">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">Selected work</p>
            <h2 className="mt-5 max-w-xl font-display text-4xl tracking-tight md:text-5xl">
              Projects with depth, not just demos.
            </h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/projects">All projects</Link>
          </Button>
        </Reveal>

        <div className="mt-20 space-y-28 md:space-y-36">
          {featured.map((project, index) => (
            <ProjectBlock key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
