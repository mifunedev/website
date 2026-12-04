export const CAP_PUBLISHED = false;
export const CAPPED_SCENARIO_ID = "node-8gb-744h";

export type PublishedScenario = {
  id: string;
  expectedUsd: number;
  uncappedUsd?: number;
};

export function publishedScenarioUsd(
  scenario: PublishedScenario,
  capPublished: boolean = CAP_PUBLISHED,
): number {
  if (scenario.id === CAPPED_SCENARIO_ID && !capPublished) {
    return scenario.uncappedUsd ?? scenario.expectedUsd;
  }
  return scenario.expectedUsd;
}
