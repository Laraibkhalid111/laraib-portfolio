import type { Metadata } from "next";
import { AboutSection } from "@/sections/about";

export const metadata: Metadata = {
  title: "About",
  description: "About Laraib Khalid — Software Engineering student and Full Stack AI Developer.",
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      <AboutSection />
    </div>
  );
}
