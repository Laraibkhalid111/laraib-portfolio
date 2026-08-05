import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig, navLinks } from "@/constants/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="container-narrow flex flex-col gap-10 px-6 py-16 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <p className="font-display text-2xl tracking-tight">{siteConfig.name}</p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {siteConfig.role} · {siteConfig.location}
          </p>
          <div className="mt-6 flex gap-4">
            <a href={siteConfig.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground transition hover:text-accent">
              <Github className="h-4 w-4" />
            </a>
            <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground transition hover:text-accent">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href={siteConfig.links.email} aria-label="Email" className="text-muted-foreground transition hover:text-accent">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="link-underline hover:text-foreground">
              {l.label}
            </Link>
          ))}
          <a href={siteConfig.links.resume} download className="link-underline hover:text-foreground">
            Resume
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="container-narrow px-6 py-5 font-mono text-[11px] text-muted-foreground md:px-10">
          © {new Date().getFullYear()} {siteConfig.name}. Crafted with intention.
        </p>
      </div>
    </footer>
  );
}
