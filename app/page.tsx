import { getCases } from "@/lib/cases";
import { HomeScreen } from "./HomeScreen";

export default async function Home() {
  return <HomeScreen cases={await getCases()} />;
}
