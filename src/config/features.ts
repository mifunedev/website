export type WebsiteFeatures = {
  monthlyPlans: boolean;
  alwaysOn: boolean;
};

export const features: WebsiteFeatures = {
  monthlyPlans: false,
  alwaysOn: false,
};

export function monthlyPlansEnabled(): boolean {
  return features.monthlyPlans;
}

export function alwaysOnEnabled(): boolean {
  return features.alwaysOn;
}
