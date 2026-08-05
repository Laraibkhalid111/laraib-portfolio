"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CommandPalette } from "@/components/layout/command-palette";
import { AmbientField } from "@/components/layout/ambient-field";
import { BackToTop } from "@/components/layout/back-to-top";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <>
      <AmbientField />
      <SiteHeader onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <main className="relative">{children}</main>
      <SiteFooter />
      <BackToTop />
    </>
  );
}
