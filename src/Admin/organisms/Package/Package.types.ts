export type PricingPackageProps = {
  id: number;
  name: string;
  summary: string;
  numberOfUsers: number;
  cost: number;
  period: string;
  showButton: boolean;
  variant: "landscape" | "potrait";
  setDisplayPlan?: (arg: boolean) => void;
};
