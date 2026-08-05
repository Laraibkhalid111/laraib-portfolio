import type { Metadata } from "next";
import { PathSection } from "@/sections/path";

export const metadata: Metadata = {
  title: "Path",
  description: "Leadership, community, achievements, and certificates.",
};

export default function AchievementsPage() {
  return (
    <div className="pt-16">
      <PathSection />
    </div>
  );
}
