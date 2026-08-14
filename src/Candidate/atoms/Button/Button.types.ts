export type ButtonVariant =
  | "primary"
  | "primary2"
  | "primary3"
  | "primary4"
  | "primaryPrimaryTwo500"
  | "secondaryPrimaryTwo500"
  | "primaryRed500"
  | "primaryOrange500"
  | "secondaryRed500"
  | "primaryBlue800"
  | "secondaryBlue800"
  | "primaryBlue500"
  | "secondaryBlue500"
  | "primaryGreen500"
  | "secondaryBlackFrame"
  | "secondaryGreen500"
  | "blackFrame"
  | "quizPrimaryBlue500"
  | "playButton";

export type ButtonWidth = "normal" | "full" | "large" | "medium" | "auto";
export type ButtonType = "submit" | "button";

export type ButtonProps = {
  variant?: ButtonVariant;
  id?: string;
  width?: ButtonWidth;
  type?: ButtonType;
  disabled?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
};

// export type ButtonVariant =
//   | "primary"
//   | "primary2"
//   | "primary3"
//   | "primary4"
//   | "primaryPrimaryTwo500"
//   | "secondaryPrimaryTwo500"
//   | "primaryRed500"
//   | "primaryOrange500"
//   | "secondaryRed500"
//   | "primaryBlue800"
//   | "secondaryBlue800"
//   | "primaryBlue500"
//   | "secondaryBlue500"
//   | "primaryGreen500"
//   | "secondaryGreen500";

// export type ButtonWidth = "normal" | "full" | "large" | "medium" | "auto";
// export type ButtonType = "submit" | "button";

// export type ButtonProps = {
//   variant?: ButtonVariant;
//   id?: string;
//   width?: ButtonWidth;
//   type?: ButtonType;
//   disabled?: boolean;
//   onClick?: () => void;
//   children?: React.ReactNode;
// };
