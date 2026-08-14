export type ButtonVariant =
  | "primary"
  | "secondary"
  | "inactive"
  | "errorButton"
  | "active"
  | "retry"
  | "Upgrade to Premium"
  | "complete"
  | "start"
  | "inprogress"
  | "flexible"
  | "cancel"
  | "flexibleButtonMobile"
  | "flexibleButtonSecondary"
  | "flexible1";

export type ButtonWidth = "normal" | "full";

export type ButtonProps = {
  variant?: ButtonVariant;
  width?: ButtonWidth;
  disabled?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
  image?: any;
  status?: string;
};
