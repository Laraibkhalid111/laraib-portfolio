import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <div className="container-narrow flex min-h-[70vh] flex-col justify-center px-6 py-28 md:px-10">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">404</p>
      <h1 className="mt-4 font-display text-5xl tracking-tight">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The route may have moved. Head home and keep exploring the work.
      </p>
      <div className="mt-8">
        <Button asChild>
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </div>
  );
}
