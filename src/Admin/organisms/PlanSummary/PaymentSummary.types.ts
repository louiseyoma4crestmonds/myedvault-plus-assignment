export type PaymentSummaryProps = {
  planId: number;
  name: string;
  cost: string;
  period: string;
  coupon?: any;
  handleClick: () => void;
};
