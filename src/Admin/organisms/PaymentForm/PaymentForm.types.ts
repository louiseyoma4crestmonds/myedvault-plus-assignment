export type PaymentFormProps = {
  handleClick: (arg: boolean) => void;
  period: string;
  getPaymentStatus: (paymentStatus: string) => void;
  clientSecret: string;
  firstName: string;
  surname: string;
  email: string;
  cost: any;
};
