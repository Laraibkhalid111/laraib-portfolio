import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/motion/reveal";
import { ProjectExplorer } from "@/components/shared/project-explorer";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected and supporting projects by Laraib Khalid.",
};

export default function ProjectsPage() {
  return (
    <div className="pb-24 pt-28">
      <div className="container-narrow px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">Archive</p>
          <h1 className="mt-4 font-display text-5xl tracking-tight md:text-6xl">All projects</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Search and filter across AI, systems, and fullstack work — each with a full case study.
          </p>
        </Reveal>

        <div className="mt-8 space-y-3 md:hidden">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="flex items-center justify-between rounded-xl border border-border px-4 py-4"
            >
              <span>{p.title}</span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          ))}
        </div>

        <div className="mt-12 hidden md:block">
          <ProjectExplorer />
        </div>
      </div>
    </div>
  );
}
