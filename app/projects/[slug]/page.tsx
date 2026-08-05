import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return { title: project.title, description: project.description };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="pb-24 pt-28">
      <div className="container-narrow px-6 md:px-10">
        <Reveal>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to work
          </Link>
        </Reveal>

        <Reveal delay={0.05} className="mt-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
            {project.categories.join(" · ")} · {project.timeline}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl tracking-tight md:text-7xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{project.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href={project.github} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </Button>
            {project.live ? (
              <Button asChild variant="outline">
                <a href={project.live} target="_blank" rel="noreferrer">
                  <ExternalLink className="h-4 w-4" /> Live demo
                </a>
              </Button>
            ) : null}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 overflow-hidden rounded-[2rem] border border-border">
          <div
            className="min-h-[18rem] md:min-h-[24rem]"
            style={{
              background: `
                radial-gradient(circle at 20% 20%, ${project.accent}77, transparent 42%),
                radial-gradient(circle at 85% 70%, ${project.accent}44, transparent 40%),
                linear-gradient(145deg, #112240, #0a192f)
              `,
            }}
          />
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <CaseBlock title="Overview" body={project.description} />
            <CaseBlock title="Problem" body={project.problem} />
            <CaseBlock title="Solution" body={project.solution} />
            <CaseList title="Engineering challenges" items={project.challenges} />
            <CaseList title="Lessons learned" items={project.lessons} />
          </div>
          <div className="space-y-6">
            <CaseList title="Architecture" items={project.architecture} />
            <CaseList title="Features" items={project.features} />
            <Reveal className="rounded-2xl border border-border bg-card/50 p-7">
              <h2 className="font-display text-2xl">Technologies</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </article>
  );
}

function CaseBlock({ title, body }: { title: string; body: string }) {
  return (
    <Reveal className="rounded-2xl border border-border bg-card/40 p-7">
      <h2 className="font-display text-2xl">{title}</h2>
      <p className="mt-4 text-[15px] leading-7 text-muted-foreground">{body}</p>
    </Reveal>
  );
}

function CaseList({ title, items }: { title: string; items: string[] }) {
  return (
    <Reveal className="rounded-2xl border border-border bg-card/40 p-7">
      <h2 className="font-display text-2xl">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
