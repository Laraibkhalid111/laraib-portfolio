import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { certificates } from "@/data/experience";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function CertificatesSection() {
  return (
    <section id="certificates" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">Certificates</p>
          <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
            Continuous learning.
          </h2>
        </div>
        <Button asChild variant="outline">
          <Link href="/certificates">View all</Link>
        </Button>
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {certificates.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 0.08}>
            <article className="glass rounded-3xl p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {cert.platform} · {cert.issued}
              </p>
              <h3 className="mt-3 font-display text-2xl">{cert.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{cert.issuer}</p>
              {"note" in cert && cert.note ? (
                <p className="mt-3 text-sm text-muted-foreground">{cert.note}</p>
              ) : null}
              {"url" in cert && cert.url ? (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm text-accent hover:underline"
                >
                  View credential <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
