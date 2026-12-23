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
    <main className="flex flex-col gap-4">
      {/* Заголовок і канали на одній темній картці; data-theme робить токени темними в обох темах сайту.
          У темній темі фон картки такий самий, як у меню. */}
      <div
        data-theme="dark"
        className="flex flex-col gap-8 rounded-card bg-surface-contact p-6 font-sans site-dark:bg-surface md:p-8"
      >
        <ContactIntro />
        <ContactChannels />
      </div>
      <ContactForm />
    </main>
  );
}
