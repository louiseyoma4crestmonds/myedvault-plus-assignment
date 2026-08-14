export type BillingDetailsProps = {
  variant: "alpha" | "beta";
  handleAddCard: (arg: boolean) => void;
  handlePaymentRetry: (arg: boolean) => void;
  handleClick: (arg: boolean) => void;
  tenant: any;
  selectedPackage?: any;
  paymentStatus: (arg: string) => void;
  handleReplaceCard: (arg: any) => void;
};
