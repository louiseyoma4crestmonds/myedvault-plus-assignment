export type PackageData = {
  map: any;
  cost: number;
  extra_days: number;
  id: number;
  package: number;
  payment_type: string;
};

export type SubscriptionTimerProps = {
  packageOptionData: PackageData[];
  crestBalance: number;
  setCrestBalance: (arg1: number) => void;
  closeModal: () => void;
  getTimer: () => void;
  userToken: string;
  userEmail: string;
  refreshPage: () => void;
};
