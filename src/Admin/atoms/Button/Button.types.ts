export type ButtonVariant =
  | "primary"
  | "primary2"
  | "primary3"
  | "primary4"
  | "primaryPrimaryTwo500"
  | "secondaryPrimaryTwo500"
  | "primaryPrimaryOne500"
  | "secondaryPrimaryOne500"
  | "primaryGreen500"
  | "secondaryGreen500"
  | "primaryBlue800"
  | "secondaryBlue800"
  | "primaryRed500"
  | "secondaryRed500"
  | "primaryBlack500"
  | "secondaryBlack500"
  | "primaryBlue500"
  | "secondaryBlue500"
  | "landing-primary"
  | "landing-primary2"
  | "landing-secondary2"
  | "landing-secondary"
  | "saasPrimaryBlue"
  | "knowledgeBasePrimaryBlue"
  | "knowledgeBaseSecondary"
  | "knowledgeBaseTabPrimary"
  | "knowledgeBaseTabSecondary"
  | "courseProgress"
  | "courseNotStarted"
  | "courseCompleted"
  | "courseBatchDelete"
  | "courseBatchDeleteActive"
  | "zoomBtn"
  | "viewPicBtn"
  | undefined;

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
