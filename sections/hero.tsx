"use client";

import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/constants/site";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { TextReveal } from "@/components/motion/text-reveal";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] items-end pb-16 pt-28 md:items-center md:pb-0 md:pt-20">
      <div className="container-narrow w-full px-6 md:px-10">
        <motion.p
          className="font-mono text-xs uppercase tracking-[0.28em] text-accent"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {siteConfig.headline} · {siteConfig.location}
        </motion.p>

        <TextReveal
          as="h1"
          text={siteConfig.name}
          className="mt-6 font-display text-[clamp(3.4rem,12vw,8rem)] leading-[0.92] tracking-[-0.03em]"
          delay={0.1}
        />

        <TextReveal
          as="p"
          text={siteConfig.heading}
          className="mt-6 max-w-3xl font-display text-[clamp(1.35rem,3.2vw,2.35rem)] leading-snug tracking-tight text-muted-foreground"
          delay={0.45}
        />

        <motion.p
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-[17px]"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.7 }}
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-3"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          <Magnetic>
            <Button asChild size="lg">
              <Link href="/#work">View selected work</Link>
            </Button>
          </Magnetic>
          <Magnetic>
            <Button asChild size="lg" variant="outline">
              <Link href="/#contact">Start a conversation</Link>
            </Button>
          </Magnetic>
        </motion.div>
      </div>

      <motion.a
        href="#work"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ delay: 1.2, duration: 2.4, repeat: Infinity }}
        aria-label="Scroll to work"
      >
        Scroll <ArrowDown className="h-3 w-3" />
      </motion.a>
    </section>
  );
}
