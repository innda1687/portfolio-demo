import type { Metadata } from "next";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactIntro } from "@/components/sections/ContactIntro";

export const metadata: Metadata = {
  title: "Contact — Diana Luppu",
  description: "Contact Diana Luppu: email, LinkedIn, Behance or a project request form.",
};

/* Шапка, футер і мова беруться з app/layout.tsx; тут лише секції сторінки. */
export default function ContactPage() {
  return (
    <main className="flex flex-col gap-section-sm">
      <ContactIntro />
      <ContactChannels />
      <ContactForm />
    </main>
  );
}
