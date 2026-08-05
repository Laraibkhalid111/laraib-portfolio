"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { ArrowUpRight, FileText, FolderGit2, Mail, User } from "lucide-react";
import { navLinks, siteConfig } from "@/constants/site";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const filteredProjects = useMemo(() => {
    const q = query.toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)) ||
        p.categories.some((c) => c.toLowerCase().includes(q))
    );
  }, [query]);

  const run = (href: string) => {
    onOpenChange(false);
    setQuery("");
    if (href.startsWith("http") || href.startsWith("mailto")) {
      window.open(href, "_blank", "noreferrer");
      return;
    }
    router.push(href);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80]">
      <button
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        aria-label="Close command palette"
        onClick={() => onOpenChange(false)}
      />
      <div className="relative mx-auto mt-[12vh] w-[min(92vw,560px)] overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
        <Command label="Command palette" shouldFilter={false}>
          <div className="flex items-center gap-2 border-b border-border px-4">
            <Command.Input
              value={query}
              onValueChange={setQuery}
              placeholder="Search pages, projects, actions…"
              className="h-14 w-full bg-transparent text-sm outline-none"
            />
            <kbd className="rounded-md border border-border px-2 py-1 font-mono text-[10px] text-muted-foreground">
              ESC
            </kbd>
          </div>
          <Command.List className="max-h-80 overflow-auto p-2">
            <Command.Empty className="px-3 py-8 text-center text-sm text-muted-foreground">
              No matches.
            </Command.Empty>

            <Command.Group heading="Navigate" className="px-2 py-2 text-xs text-muted-foreground">
              {navLinks.map((link) => (
                <Command.Item
                  key={link.href}
                  value={link.label}
                  onSelect={() => run(link.href)}
                  className={itemClass}
                >
                  <User className="h-4 w-4" />
                  {link.label}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Projects" className="px-2 py-2 text-xs text-muted-foreground">
              {filteredProjects.map((project) => (
                <Command.Item
                  key={project.slug}
                  value={project.title}
                  onSelect={() => run(`/projects/${project.slug}`)}
                  className={itemClass}
                >
                  <FolderGit2 className="h-4 w-4" />
                  {project.title}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Actions" className="px-2 py-2 text-xs text-muted-foreground">
              <Command.Item value="email" onSelect={() => run(siteConfig.links.email)} className={itemClass}>
                <Mail className="h-4 w-4" />
                Email Laraib
              </Command.Item>
              <Command.Item value="github" onSelect={() => run(siteConfig.links.github)} className={itemClass}>
                <ArrowUpRight className="h-4 w-4" />
                Open GitHub
              </Command.Item>
              <Command.Item
                value="linkedin"
                onSelect={() => run(siteConfig.links.linkedin)}
                className={itemClass}
              >
                <ArrowUpRight className="h-4 w-4" />
                Open LinkedIn
              </Command.Item>
              <Command.Item value="resume" onSelect={() => run(siteConfig.links.resume)} className={itemClass}>
                <FileText className="h-4 w-4" />
                Download resume
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}

const itemClass = cn(
  "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground aria-selected:bg-muted"
);
