"use client";

import { siteConfig } from "@/constants/site";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";

export function ContactSection() {
  return (
    <section id="contact" className="section-pad">
      <div className="container-narrow">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">Contact</p>
          <h2 className="mt-5 font-display text-4xl tracking-tight md:text-6xl">
            Let&apos;s build something that lasts.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[15px] leading-7 text-muted-foreground">
            Open to internships, collaborations, and conversations about AI products and fullstack
            systems. Prefer email — I read every message.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <Button asChild size="lg" variant="accent">
                <a href={siteConfig.links.email}>Email me</a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="outline">
                <a href={siteConfig.links.resume} download>
                  Download resume
                </a>
              </Button>
            </Magnetic>
          </div>
          <p className="mt-8 font-mono text-xs text-muted-foreground">{siteConfig.email}</p>
        </Reveal>
      </div>
    </section>
  );
}
