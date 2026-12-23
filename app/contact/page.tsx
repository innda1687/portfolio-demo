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
    /* -mt-4 гасить відступ під шапкою (mb-4), а pt-section-sm дає 64 px, як на сторінці «Про мене». */
    <main className="-mt-4 flex flex-col gap-4 pt-section-sm">
      <ContactIntro />
      {/* Канали на темній картці; data-theme робить токени темними в обох темах сайту.
          У темній темі фон картки такий самий, як у меню. mt-4 разом із gap-4 дає 32 px від заголовка. */}
      <div
        data-theme="dark"
        className="mt-4 flex flex-col rounded-card bg-surface-contact p-6 font-sans site-dark:bg-surface md:p-8"
      >
        <ContactChannels />
      </div>
      <ContactForm />
    </main>
  );
}
