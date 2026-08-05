import { HeroSection } from "@/sections/hero";
import { ProjectsSection } from "@/sections/projects";
import { AboutSection } from "@/sections/about";
import { PathSection } from "@/sections/path";
import { ContactSection } from "@/sections/contact";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <PathSection />
      <ContactSection />
    </>
  );
}
