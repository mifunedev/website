export type WebsiteFeatures = {
  monthlyPlans: boolean;
};

export const features: WebsiteFeatures = {
  monthlyPlans: false,
};

export function monthlyPlansEnabled(
  config: WebsiteFeatures = features,
): boolean {
  return config.monthlyPlans;
}
