import { redirect } from "next/navigation";

/** Roles live once under Journey — no duplicate Leadership field. */
export default function LeadershipPage() {
  redirect("/journey");
}
