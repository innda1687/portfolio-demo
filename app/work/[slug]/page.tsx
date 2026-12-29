import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCases } from "@/lib/cases";
import { CaseScreen } from "./CaseScreen";

/* Сторінки всіх кейсів збираються наперед: новий кейс із /keystatic запускає нову збірку. */
export async function generateStaticParams() {
  return (await getCases()).map(({ slug }) => ({ slug }));
}

/* Відомі кейси й так готові наперед; для невідомої адреси чекаємо відповіді сервера. */
export const instant = false;

async function findCase(params: PageProps<"/work/[slug]">["params"]) {
  const { slug } = await params;
  return (await getCases()).find((item) => item.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const work = await findCase(params);
  return work ? { title: `${work.name} — Diana Luppu` } : {};
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const work = await findCase(params);
  if (!work) notFound();
  return <CaseScreen work={work} />;
}
