export type DebitCardProps = {
  card: any;
  variant?: "alpha" | "beta";
  token: string;
  isPaymentChoice: boolean;
  handleClick: () => void;
  handleReplaceCard: (card_id: any) => void;
};
