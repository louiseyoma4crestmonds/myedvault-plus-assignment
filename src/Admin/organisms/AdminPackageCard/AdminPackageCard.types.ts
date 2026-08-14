export type AdminPackageCardProps = {
  id: number;
  name: string;
  summary: string;
  numberOfUsers: number;
  cost: number;
  value?: number;
  period: string;
  showButton?: boolean;
  isActivePlan: boolean;
  variant: "landscape" | "potrait";
  setPayForPlan: (arg: boolean) => void;
};
