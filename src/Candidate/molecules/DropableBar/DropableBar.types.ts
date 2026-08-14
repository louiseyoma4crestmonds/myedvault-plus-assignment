export type DropableBarVariant = "heading" | "item";

export type DropableBarWidth = "normal" | "full";

export type DropableBarProps = {
  variant?: DropableBarVariant;
  width?: DropableBarWidth;
  barText?: string;
  onClick?: () => void;
  children?: React.ReactNode;
};
