export type SetupIntentFormProps = {
  handleClick: (arg: boolean) => void;
  handleCloseModal: (arg: boolean) => void;
  getPaymentStatus: (paymentStatus: string) => void;
  clientSecret: string;
  email: string;
};
