export type UsersCurrentPlanProps = {
  id: number;
  plan: string;
  cost: string;
  period: string;
  tenant: any;
  downgradeDaysLeft: any;
  handelCancelDowngrade: (arg: boolean) => void;
  planDescription: string;
  viewPlanDetails: (arg: boolean) => void;
  changePlan: (arg: boolean) => void;
};
