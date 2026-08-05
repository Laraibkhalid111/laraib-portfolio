import type { Metadata } from "next";
import { ContactSection } from "@/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Laraib Khalid — email and resume.",
};

export default function ContactPage() {
  return (
    <div className="pt-8">
      <ContactSection />
    </div>
  );
}
