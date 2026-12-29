import type { Metadata } from "next";
import { getCases } from "@/lib/cases";
import { WorkScreen } from "./WorkScreen";

export const metadata: Metadata = {
  title: "Work — Diana Luppu",
  description: "Selected work by Diana Luppu: brand identity, packaging, e-commerce and digital product design.",
};

export default async function WorkPage() {
  return <WorkScreen cases={await getCases()} />;
}
