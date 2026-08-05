import { redirect } from "next/navigation";

/** Roles live once under Journey — no duplicate Experience field. */
export default function ExperiencePage() {
  redirect("/journey");
}
