export type ChatListHeaderProps = {
  placeholder?: string;
  iconPosition?: "left" | "right";
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
};
