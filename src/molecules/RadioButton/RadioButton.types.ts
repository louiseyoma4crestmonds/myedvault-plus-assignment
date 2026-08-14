export type RadioButtonVariant = "normal" | "inverted" | "invertedSmall";
export type RadioButtonOrientation = "fall" | "spread";

export type RadioButtonWidth = "normal" | "full";

export type RadioButtonProps = {
  checkBoxes: string[];
  variant?: RadioButtonVariant;
  orientation?: RadioButtonOrientation;
  width?: RadioButtonWidth;
  id?: string;
  getSelectedBox: (boxLabel: any) => void;
};
