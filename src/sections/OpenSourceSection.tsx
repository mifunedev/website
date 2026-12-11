import { getFlagshipRepos } from "@/lib/github";
import OpenSourceShowcase from "./OpenSourceShowcase";

export default async function OpenSourceSection() {
  const repos = await getFlagshipRepos();
  return <OpenSourceShowcase repos={repos} />;
}
