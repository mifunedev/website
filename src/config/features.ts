export type WebsiteFeatures = {
  monthlyPlans: boolean;
};

export const features: WebsiteFeatures = {
  monthlyPlans: false,
};

export function monthlyPlansEnabled(): boolean {
  return features.monthlyPlans;
}
