import { redirect } from "next/navigation";

/** Roles live once under Journey — no duplicate Community field. */
export default function CommunityPage() {
  redirect("/journey");
}
