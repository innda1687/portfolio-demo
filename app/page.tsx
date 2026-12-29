import { getCases, latestCases } from "@/lib/cases";
import { HomeScreen } from "./HomeScreen";

export default async function Home() {
  return <HomeScreen cases={latestCases(await getCases(), 4)} />;
}
