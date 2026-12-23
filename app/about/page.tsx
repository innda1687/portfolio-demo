import type { Metadata } from "next";
import { AboutContact } from "@/components/sections/AboutContact";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutIntro } from "@/components/sections/AboutIntro";

export const metadata: Metadata = {
  title: "About — Diana Luppu",
  description: "About Diana Luppu: experience in brand identity, digital product design and visual communication.",
};

/* Шапка, футер і мова беруться з app/layout.tsx; тут лише секції сторінки. */
export default function AboutPage() {
  return (
    /* -mt-4 гасить відступ під шапкою (mb-4), а pt-section-sm дає той самий відступ, що між блоками. */
    <main className="-mt-4 flex flex-col gap-section-sm pt-section-sm">
      <AboutIntro />
      <AboutExperience />
      <AboutContact />
    </main>
  );
}
