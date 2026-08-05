"use client";

import { useEffect, useState } from "react";
import { Github } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

type GithubUser = {
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
};

export function GithubActivitySection() {
  const [user, setUser] = useState<GithubUser | null>(null);

  useEffect(() => {
    fetch("https://api.github.com/users/Laraibkhalid111")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setUser(data))
      .catch(() => setUser(null));
  }, []);

  return (
    <section id="github" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">GitHub</p>
        <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
          Building in public.
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 glass rounded-3xl p-8 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-sm text-muted-foreground">@Laraibkhalid111</p>
            <div className="mt-6 grid grid-cols-3 gap-6">
              <Stat label="Repos" value={user?.public_repos ?? "—"} />
              <Stat label="Followers" value={user?.followers ?? "—"} />
              <Stat label="Following" value={user?.following ?? "—"} />
            </div>
          </div>
          <Button asChild variant="outline">
            <a href={siteConfig.links.github} target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" />
              Open profile
            </a>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <p className="font-display text-3xl tracking-tight">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
    </div>
  );
}
