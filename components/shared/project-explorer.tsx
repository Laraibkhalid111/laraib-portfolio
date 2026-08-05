"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { projects } from "@/data/projects";
import { Input } from "@/components/ui/input";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

const filters = ["All", "AI", "Web", "Desktop", "Full Stack", "Java", "Python"] as const;

export function ProjectExplorer() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesFilter =
        filter === "All" ||
        project.categories.includes(filter) ||
        project.tech.some((t) => t.toLowerCase().includes(filter.toLowerCase()));
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q));
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects…"
            className="pl-10"
            aria-label="Search projects"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs transition",
                filter === item
                  ? "border-accent text-accent"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 divide-y divide-border border-y border-border">
        {filtered.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.03}>
            <Link
              href={`/projects/${project.slug}`}
              className="group flex items-start justify-between gap-6 py-7"
            >
              <div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <h3 className="font-display text-2xl tracking-tight group-hover:text-accent">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {project.tech.slice(0, 4).join(" · ")}
                  </span>
                </div>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{project.subtitle}</p>
              </div>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-accent" />
            </Link>
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center text-sm text-muted-foreground">No matches.</p>
      )}
    </div>
  );
}
